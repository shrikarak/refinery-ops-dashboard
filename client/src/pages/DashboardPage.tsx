
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Layout from '../components/Layout';
import { Typography, Grid, Paper, List, ListItem, ListItemText } from '@mui/material';

const DashboardPage = () => {
    const [equipment, setEquipment] = useState([]);
    const [anomalies, setAnomalies] = useState<any[]>([]);

    useEffect(() => {
        axios.get('http://localhost:3001/api/equipment').then(response => setEquipment(response.data));
        axios.get('http://localhost:3001/api/anomalies').then(response => setAnomalies(response.data));
        axios.get('http://localhost:3001/api/anomalies/overdue').then(response => {
            setAnomalies(prev => [...prev, ...response.data]);
        });
    }, []);

    const equipmentStatus = equipment.reduce((acc, eq: any) => {
        acc[eq.status] = (acc[eq.status] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    return (
        <Layout>
            <Typography variant="h4" gutterBottom>Dashboard</Typography>
            <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 2 }}>
                        <Typography variant="h6">Equipment Status</Typography>
                        <List>
                            {Object.entries(equipmentStatus).map(([status, count]) => (
                                <ListItem key={status}>
                                    <ListItemText primary={`${status}: ${count}`} />
                                </ListItem>
                            ))}
                        </List>
                    </Paper>
                </Grid>
                <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 2 }}>
                        <Typography variant="h6">Recent Anomalies</Typography>
                        <List>
                            {anomalies.map((anomaly) => (
                                <ListItem key={anomaly.id}>
                                    <ListItemText
                                        primary={`${anomaly.equipment_name}: ${anomaly.description}`}
                                        secondary={`Severity: ${anomaly.severity}`}
                                    />
                                </ListItem>
                            ))}
                        </List>
                    </Paper>
                </Grid>
            </Grid>
        </Layout>
    );
};

export default DashboardPage;
