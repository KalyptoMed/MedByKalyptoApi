import mongoose from 'mongoose';
import * as bcrypt from 'bcryptjs';
import * as dotenv from 'dotenv';

dotenv.config();

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@medbykalypto.ng';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Admin@12345';
const ADMIN_FIRST = process.env.ADMIN_FIRST_NAME || 'Super';
const ADMIN_LAST = process.env.ADMIN_LAST_NAME || 'Admin';

const UserSchema = new mongoose.Schema(
  {
    firstName: String,
    lastName: String,
    email: { type: String, lowercase: true },
    password: String,
    role: { type: String, enum: ['user', 'vendor', 'admin'], default: 'user' },
    isVerified: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    phone: String,
    avatar: String,
  },
  { timestamps: true, collection: 'users' },
);

async function seed() {
  const uri = process.env.DEV_MONGODB_CONNECTION_URL;
  if (!uri) {
    console.error('DEV_MONGODB_CONNECTION_URL is not set in .env');
    process.exit(1);
  }

  await mongoose.connect(uri);
  console.log('Connected to MongoDB');

  const User = mongoose.model('User', UserSchema);
  const existing = await User.findOne({ email: ADMIN_EMAIL.toLowerCase() });

  if (existing) {
    if (existing.role !== 'admin') {
      await User.updateOne({ _id: existing._id }, { role: 'admin' });
      console.log(`Promoted existing user ${ADMIN_EMAIL} to admin.`);
    } else {
      console.log(`Admin account ${ADMIN_EMAIL} already exists.`);
    }
  } else {
    const hashed = await bcrypt.hash(ADMIN_PASSWORD, 10);
    await User.create({
      firstName: ADMIN_FIRST,
      lastName: ADMIN_LAST,
      email: ADMIN_EMAIL.toLowerCase(),
      password: hashed,
      role: 'admin',
      isVerified: true,
      isActive: true,
    });
    console.log(`Admin account created: ${ADMIN_EMAIL}`);
  }

  console.log(`\nLogin credentials:\n  Email:    ${ADMIN_EMAIL}\n  Password: ${ADMIN_PASSWORD}\n`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
