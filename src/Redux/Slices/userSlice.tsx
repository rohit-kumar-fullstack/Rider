import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Type for the user object
export interface IUser {
    cell: string;
    dob: { date: string; age: number };
    email: string;
    gender: string;
    id: { name: string; value: string };
    location: {
        city: string;
        coordinates: { latitude: string; longitude: string };
        country: string;
        postcode: number | string;
        state: string;
        street: { number: number; name: string };
        timezone: { offset: string; description: string };
    };
    login: {
        uuid: string;
        username: string;
        password: string;
        salt: string;
        md5: string;
        sha1: string;
        sha256: string;
    };
    name: { title: string; first: string; last: string };
    nat: string;
    phone: string;
    picture: { large: string; medium: string; thumbnail: string };
    registered: { date: string; age: number };
}

// Slice state
interface UserState {
    users: IUser[];
}

const initialState: UserState = {
    users: [],
};

export const userSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {
        setUsers: (state, action: PayloadAction<IUser[]>) => {
            state.users = action.payload;
        },

    },
});

export const { setUsers } = userSlice.actions;

export default userSlice.reducer;