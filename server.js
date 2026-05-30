import chalk from 'chalk';
import app from './src/app.js';
import connectDB from './src/db/db.js';

connectDB();

app.listen(5513, () => {
    console.log(chalk.red('server running on http://localhost:5513'));
});
