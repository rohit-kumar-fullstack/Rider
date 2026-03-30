import React, { useState } from 'react';
import { View, Text, Image, Pressable, ScrollView, Alert, Linking } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { Phone, Heart, Star, CarFront, LocateIcon } from 'lucide-react-native';
import DriverStyle from './DriverStyle';
import { showErrorAlert } from '../../Constant/ShowDailog';

const DriverDetail = () => {
    const route = useRoute();
    const { driver } = route.params as any;
    const [isFav, setIsFav] = useState(false);

    const handleCall = () => {
        if (!driver?.phone) {
            Alert.alert('Phone number not available');
            return;
        }

        const url = `tel:${driver.phone}`;
        Linking.canOpenURL(url)
            .then((supported) => {
                if (!supported) {
                    showErrorAlert('Dialer not supported on this device');
                } else {
                    return Linking.openURL(url);
                }
            })
            .catch((err) => console.error('Error opening dialer', err));
    };

    return (
        <View style={DriverStyle.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={DriverStyle.header}>
                    <Image source={{ uri: driver?.picture?.large }} style={DriverStyle.profileImage} />
                    <Text style={DriverStyle.name}>
                        {driver?.name?.first} {driver?.name?.last}
                    </Text>
                    <View style={DriverStyle.ratingRow}>
                        <Star size={16} color="#FFD700" fill="#FFD700" />
                        <Text style={DriverStyle.ratingText}>
                            {(Math.random() * 2 + 3).toFixed(1)} Rating
                        </Text>
                    </View>
                </View>

                <View style={DriverStyle.card}>
                    <View style={DriverStyle.row}>
                        <Phone size={18} />
                        <Text style={DriverStyle.value}>{driver.phone}</Text>
                    </View>

                    <View style={DriverStyle.row}>
                        <CarFront size={18} />
                        <Text style={DriverStyle.value}>Swift Dzire • White</Text>
                    </View>

                    <View style={DriverStyle.row}>
                        <LocateIcon size={18} />
                        <Text style={DriverStyle.value}>
                            {driver.location.city}, {driver.location.state}, {driver.location.country}
                        </Text>
                    </View>
                </View>
            </ScrollView>

            <View style={DriverStyle.bottomBar}>
                {/* Call */}
                <Pressable style={DriverStyle.callBtn} onPress={handleCall}>
                    <Phone color="#fff" size={20} />
                    <Text style={DriverStyle.callText}>Call</Text>
                </Pressable>

                {/* Favorite */}
                <Pressable style={DriverStyle.favBtn} onPress={() => setIsFav(!isFav)}>
                    <Heart size={22} color={isFav ? '#fff' : '#333'} fill={isFav ? 'red' : 'none'} />
                </Pressable>
            </View>
        </View>
    );
};

export default DriverDetail;