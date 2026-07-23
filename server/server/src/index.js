require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./models');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/accounts', require('./routes/accounts'));
app.use('/api/engineers', require('./routes/engineers'));
app.use('/api/parts', require('./routes/parts'));
app.use('/api/consignments', require('./routes/consignments'));
app.use('/api/jobs', require('./routes/jobs'));
app.use('/api/picks', require('./routes/picks'));
app.use('/api/stock', require('./routes/stock'));
app.use('/api/returns', require('./routes/returns'));
app.use('/api/repairs', require('./routes/repairs'));
app.use('/api/carriers', require('./routes/carriers'));
app.use('/api/customer-tracking', require('./routes/customerTracking'));
app.use('/api/requests', require('./routes/requests'));
app.use('/api/field-items', require('./routes/fieldItems'));
app.use('/api/exceptions', require('./routes/exceptions'));
app.use('/api/status-changes', require('./routes/statusChanges'));
app.use('/api/dashboard', require('./routes/dashboard'));
app.use('/api/outbound', require('./routes/outbound'));
app.use('/api/users', require('./routes/users'));
app.use('/api/sites', require('./routes/sites'));

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

db.sequelize.sync({ alter: true }).then(() => {
  console.log('Database synced');
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}).catch((err) => {
  console.error('Database sync failed:', err);
});
