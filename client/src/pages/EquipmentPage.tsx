
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { useAuth } from '../App';
import { Typography, Button, Table, TableBody, TableCell, TableHead, TableRow, Paper } from '@mui/material';

const EquipmentPage = () => {
    const [equipment, setEquipment] = useState([]);
    const auth = useAuth();

    const fetchEquipment = () => {
        axios.get('http://localhost:3001/api/equipment').then(response => setEquipment(response.data));
    }

    useEffect(() => {
        fetchEquipment();
    }, []);

    const handleDelete = (id: number) => {
        axios.delete(`http://localhost:3001/api/equipment/${id}`).then(() => {
            fetchEquipment();
        });
    };

    return (
        <Layout>
            <Typography variant="h4" gutterBottom>Equipment</Typography>
            {auth?.user?.role === 'manager' && (
                <Button variant="contained" component={Link} to="/equipment/new">Add Equipment</Button>
            )}
            <Paper sx={{ mt: 2 }}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Name</TableCell>
                            <TableCell>Type</TableCell>
                            <TableCell>Location</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell>Last Maintenance</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {equipment.map((eq: any) => (
                            <TableRow key={eq.id}>
                                <TableCell>
                                    <Link to={`/equipment/${eq.id}`}>{eq.name}</Link>
                                </TableCell>
                                <TableCell>{eq.type}</TableCell>
                                <TableCell>{eq.location}</TableCell>
                                <TableCell>{eq.status}</TableCell>
                                <TableCell>{eq.last_maintenance_date}</TableCell>
                                <TableCell>
                                    {auth?.user?.role === 'manager' && (
                                        <>
                                            <Button component={Link} to={`/equipment/${eq.id}?edit=true`}>Edit</Button>
                                            <Button onClick={() => handleDelete(eq.id)}>Delete</Button>
                                        </>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Paper>
        </Layout>
    );
};

export default EquipmentPage;
