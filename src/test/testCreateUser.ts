import { createUser } from "@/controllers/users"
import logger from '@/lib/logging';
import { userData } from "@/models/UserData";
import GenerateAvatar from "@/util/Avatars";

export const generateTestUser = async () => {
    const testUser: userData = {
        email: "ankitdas@gmail.com",
        provider: "google",
        providerId: "google-provider-id",
        username: "ankit",
        profile: {
            name: "Ankit Das",
            avatar: GenerateAvatar()
        }
    }

    try {
        const user = await createUser(testUser);
        return user;
    } catch(err) {
        logger.error(err);
    }
}

