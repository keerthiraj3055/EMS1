import React, { useEffect, useState } from 'react';
import useAuth from '../hooks/useAuth';
import { listEmployees } from '../api/api';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import DeleteIcon from '@mui/icons-material/Delete';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import { useNotification } from '../context/NotificationContext';
import TablePagination from '@mui/material/TablePagination';
import TextField from '@mui/material/TextField';
import CenterCard from './CenterCard';
import Typography from '@mui/material/Typography';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableRow from '@mui/material/TableRow';
import Skeleton from '@mui/material/Skeleton';
import TableHead from '@mui/material/TableHead';

export default function EmployeeList() {
  const { token } = useAuth();
  const { notify } = useNotification();
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  useEffect(() => {
    async function fetchEmployees() {
      setLoading(true);
      const res = await listEmployees(token);
      setEmployees(Array.isArray(res) ? res : []);
      setLoading(false);
    }
    fetchEmployees();
  }, [token]);

  if (loading) return (
    <CenterCard maxWidth={900}>
      <Typography variant="h6" fontWeight="bold" color="primary" gutterBottom>
        Employee List
      </Typography>
      <Box sx={{ overflowX: 'auto' }}>
        <TableContainer>
          <Table sx={{ width: '100%', tableLayout: 'auto' }}>
          <TableHead>
            <TableRow>
              <TableCell><Skeleton width={80} /></TableCell>
              <TableCell><Skeleton width={120} /></TableCell>
              <TableCell><Skeleton width={100} /></TableCell>
              <TableCell><Skeleton width={100} /></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {[...Array(5)].map((_, i) => (
              <TableRow key={i}>
                <TableCell><Skeleton width={80} /></TableCell>
                <TableCell><Skeleton width={120} /></TableCell>
                <TableCell><Skeleton width={100} /></TableCell>
                <TableCell><Skeleton width={100} /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        </TableContainer>
      </Box>
    </CenterCard>
  );

  const handleDelete = async () => {
    setConfirmOpen(false);
    if (!deleteId) return;
    try {
      const res = await import('../api/api').then(m => m.deleteEmployee(token, deleteId));
      if (res && res.message === 'Employee deleted') {
        setEmployees(prev => prev.filter(e => e._id !== deleteId));
        notify('Employee deleted', 'success');
      } else {
        notify(res.message || 'Error deleting employee', 'error');
      }
    } catch (err) {
      notify('Error deleting employee', 'error');
    }
    setDeleteId(null);
  };

  // Filter and paginate employees
  const filtered = employees.filter(emp =>
    emp.name.toLowerCase().includes(search.toLowerCase()) ||
    emp.email.toLowerCase().includes(search.toLowerCase()) ||
    (emp.department || '').toLowerCase().includes(search.toLowerCase()) ||
    (emp.designation || '').toLowerCase().includes(search.toLowerCase())
  );
  const paginated = filtered.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <CenterCard maxWidth={1000}>
      <Typography variant="h6" fontWeight="bold" color="primary" gutterBottom>
        Employee List
      </Typography>
      <TextField
        label="Search"
        value={search}
        onChange={e => { setSearch(e.target.value); setPage(0); }}
        fullWidth
        sx={{ mb: 2 }}
      />
      <Box sx={{ overflowX: 'auto' }}>
        <TableContainer>
          <Table sx={{ width: '100%', tableLayout: 'auto' }}>
            <TableHead>
              <TableRow>
                <TableCell sx={{ whiteSpace: 'nowrap', textAlign: 'left' }}>Name</TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap', textAlign: 'left' }}>Email</TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap', textAlign: 'left' }}>Department</TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap', textAlign: 'left' }}>Designation</TableCell>
                <TableCell align="center" sx={{ whiteSpace: 'nowrap' }}>Actions</TableCell>
              </TableRow>
            </TableHead>
          <TableBody>
            {paginated.map(emp => (
              <TableRow key={emp._id}>
                <TableCell sx={{ whiteSpace: 'nowrap', textAlign: 'left' }}>{emp.name}</TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap', textAlign: 'left' }}>{emp.email}</TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap', textAlign: 'left' }}>{emp.department}</TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap', textAlign: 'left' }}>{emp.designation}</TableCell>
                <TableCell align="center">
                  <IconButton color="error" onClick={() => { setDeleteId(emp._id); setConfirmOpen(true); }}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            {paginated.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center">No employees found.</TableCell>
              </TableRow>
            )}
          </TableBody>
          </Table>
        </TableContainer>
      </Box>
      <TablePagination
        component="div"
        count={filtered.length}
        page={page}
        onPageChange={(e, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={e => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
        rowsPerPageOptions={[5, 10, 25]}
      />
      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this employee? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)} color="primary">Cancel</Button>
          <Button onClick={handleDelete} color="error" variant="contained">Delete</Button>
        </DialogActions>
      </Dialog>
    </CenterCard>
  );
}
