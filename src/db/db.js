import chalk from 'chalk';
import mongoose from 'mongoose';

const connectDB = async () => {
    await mongoose.connect(
        'mongodb+srv://rakibulrahmandev_db_user:2UOlKXR94lYejdmh@cluster0.fjienw4.mongodb.net/notes',
    );

    console.log(chalk.blue('mongodb connected successfully.'));
};

export default connectDB;
