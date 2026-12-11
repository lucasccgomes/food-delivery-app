import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

const config = {
  projectId: process.env.EXPO_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.EXPO_PUBLIC_SANITY_DATASET || 'development', 
  useCdn: true,
  apiVersion: '2023-05-03', 
};

const sanityClient = config.projectId ? createClient(config) : null;

const builder = sanityClient ? imageUrlBuilder(sanityClient) : null;

export const urlFor = (source) => typeof source === 'string' ? { url: () => source } : builder ? builder.image(source) : { url: () => '' };

export default sanityClient;
