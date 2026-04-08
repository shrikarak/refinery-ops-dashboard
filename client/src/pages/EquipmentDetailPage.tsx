
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import Layout from '../components/Layout';
import { Typography, Paper, Grid, TextField, Button, List, ListItem, ListItemText } from '@mui/material';

const EquipmentDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const isEditMode = new URLSearchParams(location.search).get('edit') === 'true';
    const isNew = id === 'new';

    const [equipment, setEquipment] = useState<any>({});
    const [logs, setLogs] = useState([]);
    const [formState, setFormState] = useState({ name: '', type: '', location: '', status: '', last_maintenance_date: '' });
    const [logNotes, setLogNotes] = useState('');
    const [anomalyDescription, setAnomalyDescription] = useState('');
    const [anomalySeverity, setAnomalySeverity] = useState('Low');


    useEffect(() => {
        if (!isNew) {
            axios.get(`http://localhost:3001/api/equipment/${id}`).then(response => {
                setEquipment(response.data);
                setFormState(response.data);
            });
            axios.get(`http://localhost:3001/api/equipment/${id}/logs`).then(response => setLogs(response.data));
        }
    }, [id, isNew]);

    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormState({ ...formState, [e.target.name]: e.target.value });
    };

    const handleFormSubmit = () => {
        if (isNew) {
            axios.post('http://localhost:3001/api/equipment', formState).then(() => navigate('/equipment'));
        } else {
            axios.put(`http://localhost:3001/api/equipment/${id}`, formState).then(() => navigate(`/equipment/${id}`));
        }
    };
    
    const handleAddLog = () => {
        axios.post(`http://localhost:3001/api/equipment/${id}/logs`, { date: new Date().toISOString().split('T')[0], notes: logNotes }).then(() => {
            axios.get(`http://localhost:3001/api/equipment/${id}/logs`).then(response => setLogs(response.data));
            setLogNotes('');
        });
    };

    const handleReportAnomaly = () => {
        axios.post('http://localhost:3001/api/anomalies', { equipment_id: id, description: anomalyDescription, severity: anomalySeverity }).then(() => {
            setAnomalyDescription('');
            setAnomalySeverity('Low');
        });
    };


    if (isEditMode || isNew) {
        return (
            <Layout>
                <Typography variant="h4" gutterBottom>{isNew ? 'Add Equipment' : 'Edit Equipment'}</Typography>
                <Paper sx={{ p: 2 }}>
                    <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}><TextField fullWidth label="Name" name="name" value={formState.name} onChange={handleFormChange} /></Grid>
                        <Grid item xs={12} sm={6}><TextField fullWidth label="Type" name="type" value={formState.type} onChange={handleFormChange} /></Grid>
                        <Grid item xs={12} sm={6}><TextField fullWidth label="Location" name="location" value={formState.location} onChange={handleFormChange} /></Grid>
                        <Grid item xs={12} sm={6}><TextField fullWidth label="Status" name="status" value={formState.status} onChange={handleFormChange} /></Grid>
                        <Grid item xs={12} sm={6}><TextField fullWidth label="Last Maintenance Date" name="last_maintenance_date" type="date" value={formState.last_maintenance_date} onChange={handleFormChange} InputLabelProps={{ shrink: true }} /></Grid>
                    </Grid>
                    <Button sx={{ mt: 2 }} variant="contained" onClick={handleFormSubmit}>Save</Button>
                </Paper>
            </Layout>
        )
    }

    return (
        <Layout>
            <Typography variant="h4" gutterBottom>{equipment.name}</Typography>
            <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 2 }}>
                        <Typography variant="h6">Details</Typography>
                        <Typography>Type: {equipment.type}</Typography>
                        <Typography>Location: {equipment.location}</Typography>
                        <Typography>Status: {equipment.status}</Typography>
                        <Typography>Last Maintenance: {equipment.last_maintenance_date}</Typography>
                    </Paper>
                    <Paper sx={{ p: 2, mt: 2 }}>
                        <Typography variant="h6">Report Anomaly</Typography>
                        <TextField fullWidth label="Description" value={anomalyDescription} onChange={(e) => setAnomalyDescription(e.target.value)} margin="normal" />
                        <TextField fullWidth label="Severity" value={anomalySeverity} onChange={(e) => setAnomalySeverity(e.target.value)} margin="normal" />
                        <Button variant="contained" onClick={handleReportAnomaly}>Report</Button>
                    </Paper>
                </Grid>
                <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 2 }}>
                        <Typography variant="h6">Maintenance Logs</Typography>
                        <List>
                            {logs.map((log: any) => (
                                <ListItem key={log.id}><ListItemText primary={log.notes} secondary={log.date} /></ListItem>
                            ))}
                        </List>
                        <TextField fullWidth label="New Log Entry" value={logNotes} onChange={(e) => setLogNotes(e.target.value)} margin="normal" />
                        <Button variant="contained" onClick={handleAddLog}>Add Log</Button>
                    </Paper>
                </Grid>
            </Grid>
        </Layout>
    );
};

export default EquipmentDetailPage;
