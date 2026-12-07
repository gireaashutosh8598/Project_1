import mongoose from 'mongoose';

function getMongoUri() 
{
  const configuredUri = process.env.MONGODB_URI;

  // This network refuses Node's SRV DNS queries. Use Atlas hosts directly
  // while preserving the credentials and database from .env.
  if (configuredUri?.startsWith('mongodb+srv://')) 
  {
    const source = new URL(configuredUri);
    const hosts = [
      'ac-1bqepso-shard-00-00.gsomiiu.mongodb.net:27017',
      'ac-1bqepso-shard-00-01.gsomiiu.mongodb.net:27017',
      'ac-1bqepso-shard-00-02.gsomiiu.mongodb.net:27017',
    ].join(',');
    const query = new URLSearchParams(source.search);
    query.set('ssl', 'true');
    query.set('authSource', 'admin');
    query.set('replicaSet', 'atlas-ytq4w8-shard-0');
    query.set('retryWrites', 'true');
    query.set('w', 'majority');
    return `mongodb://${source.username}:${source.password}@${hosts}/${source.pathname.slice(1)}?${query}`;
  }

  return configuredUri;
}

export async function connectDatabase() 
{
  await mongoose.connect(getMongoUri());
  console.log('Connected to MongoDB');
}