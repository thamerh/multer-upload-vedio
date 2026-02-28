import bcrypt from 'bcryptjs';
import User from '../models/userModel.js';

// Function to create admin user if it doesn't exist
const createAdminIfNotExist = async () => {
    try {
        // Check if an admin user already exists
        const adminUser = await User.findOne({ role: 'admin' });

        if (!adminUser) {
            // Hash the default admin password
            const passwordHash = await bcrypt.hash('test', 10);

            // Create the admin user
            await User.create({
                name: 'Admin ',
                email: 'admin.contact@gmail.com',
                password: passwordHash,
                role: 'admin',
            });

            console.log('Admin user created successfully!');
        } else {
            console.log('Admin user already exists!');
        }
    } catch (error) {
        console.error('Error creating admin user:', error);
    }
};

export default createAdminIfNotExist;