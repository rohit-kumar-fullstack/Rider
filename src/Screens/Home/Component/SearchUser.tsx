import { useNavigation } from '@react-navigation/native';
import React, { useState, useMemo, useEffect } from 'react';
import { View, TextInput, FlatList, Text, TouchableOpacity, StyleSheet, Modal, Keyboard, Pressable, Animated, Easing, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NavigationString } from '../../../Constant/AllImports';

const { height } = Dimensions.get('window');

type Props = {
    users: any[];
    visible: boolean;
    onClose: () => void;
};

const SuggestionItem = React.memo(({ user, onSelect }: any) => {
    return (
        <TouchableOpacity
            style={styles.suggestionItem}
            onPress={() => onSelect(user)}
            activeOpacity={0.7}
        >
            <Text style={styles.suggestionText}>
                {user.name.first} {user.name.last || ''}
            </Text>
        </TouchableOpacity>
    );
});

const UserSearchModal: React.FC<Props> = ({ users, visible, onClose }) => {
    const [query, setQuery] = useState('');
    const insets = useSafeAreaInsets();
    const Navigation = useNavigation<any>();

    // Slide
    const slideAnim = useMemo(() => new Animated.Value(height), []);

    useEffect(() => {   
        if (visible) {
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 300,
                easing: Easing.out(Easing.ease),
                useNativeDriver: true,
            }).start();
        } else {
            Animated.timing(slideAnim, {
                toValue: height,
                duration: 200,
                easing: Easing.in(Easing.ease),
                useNativeDriver: true,
            }).start(() => setQuery(''));
        }
    }, [visible]);

    const filteredUsers = useMemo(() => {
        if (!query.trim()) return [];
        return users.filter(user =>
            user.name.first.toLowerCase().includes(query.toLowerCase())
        );
    }, [query, users]);

    const handleSelect = (user: any) => {
        Navigation.navigate(NavigationString.DriverDetail, { driver: user })
        Keyboard.dismiss();
        onClose();
    };

    if (!visible) return null;

    return (
        <Modal transparent animationType="fade" visible={visible} style={{ flex: 1 }}>
            <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'white', marginTop: -20 }}>
                {/*  overlay */}
                <Pressable style={styles.overlay} onPress={onClose} />

                <Animated.View
                    style={[styles.modalContainer, { transform: [{ translateY: slideAnim }] }]}
                >
                    {/* Header */}
                    <View style={[styles.header, { paddingTop: insets.top + 15 }]}>
                        <TextInput
                            style={styles.input}
                            placeholder="Search users..."
                            placeholderTextColor="#888"
                            value={query}
                            onChangeText={setQuery}
                            autoFocus
                        />
                    </View>

                    {/* User list */}
                    <View style={styles.listContainer}>
                        {filteredUsers.length === 0 && query.trim() !== '' ? (
                            <Text style={styles.noResult}>No users found</Text>
                        ) : (
                            <FlatList
                                keyboardShouldPersistTaps="handled"
                                data={filteredUsers}
                                keyExtractor={item => item.id.toString()}
                                renderItem={({ item }) => (
                                    <SuggestionItem user={item} onSelect={handleSelect} />
                                )}
                                contentContainerStyle={{ paddingBottom: 50 }}
                            />
                        )}
                    </View>

                    {/* Close button */}
                    <TouchableOpacity style={styles.closeButton} onPress={onClose} activeOpacity={0.7}>
                        <Text style={styles.closeText}>Close</Text>
                    </TouchableOpacity>
                </Animated.View>
            </View>
        </Modal>
    );
};

export default UserSearchModal;

const styles = StyleSheet.create({
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#00000055',
    },
    modalContainer: {
        position: 'absolute',
        top: 0,
        width: '100%',
        height: '100%',
        backgroundColor: '#f2f2f7',
    },
    header: {
        backgroundColor: '#fff',
        paddingHorizontal: 16,
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
    },
    input: {
        height: 50,
        backgroundColor: '#f0f0f0',
        borderRadius: 15,
        paddingHorizontal: 20,
        color: '#333',
        fontSize: 16,
        fontWeight: '500',
    },
    listContainer: {
        flex: 1,
        paddingHorizontal: 16,
        paddingTop: 10,
    },
    suggestionItem: {
        paddingVertical: 14,
        paddingHorizontal: 16,
        backgroundColor: '#fff',
        borderRadius: 12,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
        elevation: 2,
    },
    suggestionText: {
        fontSize: 16,
        color: '#333',
        fontWeight: '500',
    },
    noResult: {
        fontSize: 16,
        textAlign: 'center',
        marginTop: 20,
        color: '#888',
    },
    closeButton: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        padding: 16,
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#ddd',
        alignItems: 'center',
    },
    closeText: {
        fontSize: 16,
        color: '#2575fc',
        fontWeight: 'bold',
    },
});