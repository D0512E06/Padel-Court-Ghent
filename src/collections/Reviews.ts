import type { CollectionConfig } from 'payload'
import { editorsOnly, nobody } from '../access'

// One visitor's review of the club: stars, an optional text and an optional first name.
// Nobody can create one in /admin or through the API: the review form on the About page
// checks the details first, then saves it. A review only shows on the website once an
// editor has ticked "Approved".
export const Reviews: CollectionConfig = {
  slug: 'reviews',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'rating', 'approved', 'createdAt'],
  },
  access: {
    create: nobody,
    read: editorsOnly,
    update: editorsOnly,
    delete: editorsOnly,
  },
  fields: [
    { name: 'rating', type: 'number', required: true, min: 1, max: 5 },
    { name: 'comment', type: 'textarea', maxLength: 500 },
    { name: 'name', type: 'text', maxLength: 60 },
    {
      name: 'approved',
      type: 'checkbox',
      defaultValue: false,
      index: true,
      admin: { description: 'Tick to show this review on the About page.' },
    },
  ],
  timestamps: true,
}