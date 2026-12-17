import type {FirebaseOptions} from "firebase/app";

// Shape of src/enviroments/enviroment*.ts. Everything here is bundled into the client, so never put secrets in it.
// An empty Firebase configuration disables analytics.
export interface AppEnvironment {
    production: boolean;
    firebaseConfig: FirebaseOptions;
}
