import expess from 'express';

import userRoutes from './routes/User.routes.js';
const app = expess();



app.use('/api/v1/user', userRoutes);


app.listen(8080, () => {
    console.log('Server is running on port 8080');
})

