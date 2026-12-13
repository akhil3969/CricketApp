import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';


const firebaseConfig = {
    // firebase apikes
};

const app = initializeApp(firebaseConfig);
export const database = getAuth(app);