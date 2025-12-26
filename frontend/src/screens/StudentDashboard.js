import React, { useState, useCallback, useContext } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, RefreshControl } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { AuthContext } from '../context/AuthContext';
import { getIssues } from '../services/api';

const StudentDashboard = ({ navigation }) => {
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

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <View style={styles.header}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={[styles.status, getStatusColor(item.status)]}>{item.status}</Text>
            </View>
            <Text style={styles.category}>{item.category}</Text>
            <Text numberOfLines={2}>{item.description}</Text>
            {item.remarks ? <Text style={styles.remarks}>Admin: {item.remarks}</Text> : null}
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
                <Text style={styles.headerTitle}>My Issues</Text>
                <TouchableOpacity onPress={logoutUser}>
                    <Text style={styles.logout}>Logout</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={issues}
                keyExtractor={(item) => item._id}
                renderItem={renderItem}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadIssues} />}
                ListEmptyComponent={<Text style={styles.empty}>No issues reported yet.</Text>}
            />

            <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('AddIssue')}>
                <Text style={styles.fabText}>+</Text>
            </TouchableOpacity>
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
    category: { color: '#666', marginBottom: 5, fontStyle: 'italic' },
    remarks: { marginTop: 5, color: 'blue' },
    fab: { position: 'absolute', right: 20, bottom: 20, backgroundColor: '#007bff', width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', elevation: 5 },
    fabText: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
    empty: { textAlign: 'center', marginTop: 50, color: '#999' },
});

export default StudentDashboard;
