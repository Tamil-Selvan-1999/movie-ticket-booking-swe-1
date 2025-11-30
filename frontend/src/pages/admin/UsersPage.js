import React, { useEffect, useState } from 'react';
import api from '../../utils/axios';
import { Box, Typography, Paper, Grid, Button, Select, MenuItem } from '@mui/material';
import Loader from '../../components/Loader';
import Message from '../../components/Message';

const UsersPage = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [users, setUsers] = useState([]);

  const load = async () => {
    try {
      const { data } = await api.get('/users');
      setUsers(data);
    } catch (e) {
      setError(e.response?.data?.message || e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const updateRole = async (id, role) => {
    try {
      await api.put(`/users/${id}`, { role });
      load();
    } catch (e) { setError(e.response?.data?.message || e.message); }
  };

  const remove = async (id) => {
    try {
      await api.delete(`/users/${id}`);
      load();
    } catch (e) { setError(e.response?.data?.message || e.message); }
  };

  if (loading) return <Loader />;
  if (error) return <Message severity="error">{error}</Message>;

  return (
    <Box>
      <Typography variant="h5" gutterBottom>Manage Users</Typography>
      <Grid container spacing={2}>
        {users.map((u) => (
          <Grid item xs={12} md={6} key={u._id}>
            <Paper style={{ padding: 16 }}>
              <Typography variant="h6">{u.username}</Typography>
              <Typography variant="body2">{u.email}</Typography>
              <Box mt={1} display="flex" alignItems="center" gap={8}>
                <Select value={u.role} onChange={(e) => updateRole(u._id, e.target.value)}>
                  <MenuItem value="customer">Customer</MenuItem>
                  <MenuItem value="admin">Admin</MenuItem>
                </Select>
                <Button color="secondary" onClick={() => remove(u._id)}>Delete</Button>
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default UsersPage;
