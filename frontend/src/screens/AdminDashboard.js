import React, { useState, useCallback, useContext } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, RefreshControl, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { AuthContext } from '../context/AuthContext';
import { getIssues, updateIssueStatus } from '../services/api';

const AdminDashboard = ({ navigation }) => {
    const { logoutUser } = useContext(AuthContext);
    const [issues, setIssues] = useState([]);
    const [refreshing, setRefreshing] = useState(false);

    const loadIssues = async () => {
        try {
            setRefreshing(true);
            const { data } = await getIssues();
            setIssues(data);
        } catch (error) {
            console.error(error);
        } finally {
            setRefreshing(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            loadIssues();
        }, [])
    );

    const handleStatusUpdate = async (id, newStatus) => {
        try {
            await updateIssueStatus(id, newStatus, 'Status updated by Admin');
            Alert.alert('Success', `Issue marked as ${newStatus}`);
            loadIssues();
        } catch (error) {
            Alert.alert('Error', 'Failed to update status');
        }
    };

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <View style={styles.header}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={[styles.status, getStatusColor(item.status)]}>{item.status}</Text>
            </View>
            <Text style={styles.meta}>By: {item.createdBy?.name || 'Unknown'} | {item.category}</Text>
            <Text numberOfLines={2} style={styles.desc}>{item.description}</Text>

            <View style={styles.actions}>
                {item.status !== 'In Progress' && item.status !== 'Resolved' && (
                    <TouchableOpacity style={[styles.btn, styles.btnProgress]} onPress={() => handleStatusUpdate(item._id, 'In Progress')}>
                        <Text style={styles.btnText}>Start</Text>
                    </TouchableOpacity>
                )}
                {item.status !== 'Resolved' && (
                    <TouchableOpacity style={[styles.btn, styles.btnResolve]} onPress={() => handleStatusUpdate(item._id, 'Resolved')}>
                        <Text style={styles.btnText}>Resolve</Text>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );

    const getStatusColor = (status) => {
        switch (status) {
            case 'Resolved': return { color: 'green' };
            case 'In Progress': return { color: 'orange' };
            default: return { color: 'red' };
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.topBar}>
                <Text style={styles.headerTitle}>Admin Dashboard</Text>
                <TouchableOpacity onPress={logoutUser}>
                    <Text style={styles.logout}>Logout</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={issues}
                keyExtractor={(item) => item._id}
                renderItem={renderItem}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadIssues} />}
                ListEmptyComponent={<Text style={styles.empty}>No issues found.</Text>}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5' },
    topBar: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, backgroundColor: '#fff', alignItems: 'center' },
    headerTitle: { fontSize: 20, fontWeight: 'bold' },
    logout: { color: 'red' },
    card: { backgroundColor: '#fff', padding: 15, margin: 10, borderRadius: 8, elevation: 2 },
    header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
    title: { fontWeight: 'bold', fontSize: 16 },
    status: { fontWeight: 'bold' },
    meta: { color: '#666', fontSize: 12, marginBottom: 5 },
    desc: { marginBottom: 10 },
    actions: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 5 },
    btn: { paddingVertical: 5, paddingHorizontal: 10, borderRadius: 5, marginLeft: 10 },
    btnProgress: { backgroundColor: 'orange' },
    btnResolve: { backgroundColor: 'green' },
    btnText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
    empty: { textAlign: 'center', marginTop: 50, color: '#999' },
});

export default AdminDashboard;
