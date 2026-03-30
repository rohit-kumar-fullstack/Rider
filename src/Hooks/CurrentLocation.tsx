import Geolocation from '@react-native-community/geolocation';
import { requestSinglePermission } from '../Permission';

const getLocation = async () => {
    const hasPermission = await requestSinglePermission('ACCESS_FINE_LOCATION',);

    if (!hasPermission) {
        console.log("Permission denied");
        return;
    }

    Geolocation.getCurrentPosition(
        position => {
            const { latitude, longitude } = position.coords;
            console.log("Lat:", latitude, "Lng:", longitude);
        },
        error => {
            console.log("Error:", error.message);
        },
        {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 10000,
        }
    );
};

export default getLocation;