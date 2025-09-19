import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    TextInput,
    StyleSheet,
    Alert,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const HelpPage = () => {
    const [rating, setRating] = useState(0);
    const [selectedReason, setSelectedReason] = useState('');
    const [description, setDescription] = useState('');

    const reasons = ['Order Issue', 'Delay', 'Refund', 'General Support'];

    const handleSubmit = () => {
        if (!rating || !selectedReason || !description.trim()) {
            Alert.alert('Please fill out all fields');
            return;
        }

        console.log('Submitted:', { rating, selectedReason, description });
        Alert.alert('Thank you', 'Your support request has been submitted.');

        setRating(0);
        setSelectedReason('');
        setDescription('');
    };

    return (

        <View style={styles.container}>
            <Text style={styles.title}>Help & Support</Text>

            <Text style={styles.label}>Rate Your Order</Text>
            <View style={styles.starContainer}>
                {[1, 2, 3, 4, 5].map((num) => (
                    <TouchableOpacity key={num} onPress={() => setRating(num)}>
                        <FontAwesome
                            name={rating >= num ? 'star' : 'star-o'}
                            size={32}
                            color="#FFD700"
                            style={styles.star}
                            />
                    </TouchableOpacity>
                ))}
            </View>

            <Text style={styles.label}>Select Issue</Text>
            <View style={styles.reasonsContainer}>
                {reasons.map((reason) => (
                    <TouchableOpacity
                    key={reason}
                    style={[
                        styles.reasonBtn,
                        selectedReason === reason && styles.selectedReason,
                    ]}
                    onPress={() => setSelectedReason(reason)}
                    >
                        <Text
                            style={[
                                styles.reasonText,
                                selectedReason === reason && styles.selectedText,
                            ]}
                            >
                            {reason}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Text style={styles.label}>Describe the issue</Text>
            <TextInput
                style={styles.textArea}
                placeholder="Type your message here..."
                multiline
                numberOfLines={4}
                value={description}
                onChangeText={setDescription}
                />

            <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
                <Text style={styles.submitText}>Submit</Text>
            </TouchableOpacity>
        </View>
    );
};

export default HelpPage;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 25,
        textAlign: 'center',
    },
    label: {
        fontSize: 16,
        marginVertical: 10,
        color: '#333',
    },
    starContainer: {
        flexDirection: 'row',
        marginBottom: 15,
    },
    star: {
        marginRight: 10,
    },
    reasonsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
        marginBottom: 20,
    },
    reasonBtn: {
        padding: 10,
        backgroundColor: '#eee',
        borderRadius: 20,
        marginRight: 10,
        marginBottom: 10,
    },
    selectedReason: {
        backgroundColor: '#6200ea',
    },
    reasonText: {
        color: '#333',
    },
    selectedText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    textArea: {
        height: 100,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 10,
        padding: 10,
        textAlignVertical: 'top',
        marginBottom: 20,
    },
    submitBtn: {
        backgroundColor: '#6200ea',
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: 'center',
    },
    submitText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
