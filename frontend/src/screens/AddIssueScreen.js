import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Image, TouchableOpacity, Alert, ScrollView } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { createIssue } from '../services/api';

const AddIssueScreen = ({ navigation }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('Infrastructure');
    const [image, setImage] = useState(null);

    const categories = ['Electrical', 'Water', 'Internet', 'Infrastructure', 'Other'];

    const pickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
            base64: true,
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
            // In a real app, you'd upload this to S3/Cloudinary. 
            // Here we'll just pass the URI or base64 if needed.
            // For simplicity in this assignment, we might just store the mock URI or skipped.
        }
    };

    const handleSubmit = async () => {
        if (!title || !description) {
            Alert.alert('Error', 'Please fill all fields');
            return;
        }

        try {
            // Passing image URI directly; in production, upload first and get URL.
            await createIssue({ title, description, category, photoUrl: image || '' });
            Alert.alert('Success', 'Issue reported successfully');
            navigation.goBack();
        } catch (error) {
            Alert.alert('Error', error.response?.data?.message || 'Failed to report issue');
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.label}>Title</Text>
            <TextInput style={styles.input} value={title} onChangeText={setTitle} />

            <Text style={styles.label}>Description</Text>
            <TextInput style={[styles.input, styles.textArea]} value={description} onChangeText={setDescription} multiline />

            <Text style={styles.label}>Category</Text>
            <View style={styles.categoryContainer}>
                {categories.map((cat) => (
                    <TouchableOpacity
                        key={cat}
                        onPress={() => setCategory(cat)}
                        style={[styles.catBtn, category === cat && styles.activeCat]}
                    >
                        <Text style={styles.catText}>{cat}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Button title="Pick an Image" onPress={pickImage} />
            {image && <Image source={{ uri: image }} style={styles.image} />}

            <View style={styles.submitBtn}>
                <Button title="Submit Issue" onPress={handleSubmit} />
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { padding: 20 },
    label: { fontSize: 16, fontWeight: 'bold', marginTop: 10 },
    input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 5, marginTop: 5 },
    textArea: { height: 100, textAlignVertical: 'top' },
    categoryContainer: { flexDirection: 'row', flexWrap: 'wrap', marginVertical: 10 },
    catBtn: { padding: 8, borderWidth: 1, borderRadius: 20, marginRight: 10, marginBottom: 10 },
    activeCat: { backgroundColor: '#ddd' },
    image: { width: 200, height: 200, marginTop: 10, alignSelf: 'center' },
    submitBtn: { marginTop: 20 },
});

export default AddIssueScreen;
