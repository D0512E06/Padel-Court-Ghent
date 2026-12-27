import type { CollectionConfig } from 'payload'
import { editorsOnly, nobody } from '../access'

export const LessonRequests: CollectionConfig = {
  slug: 'lesson-requests',
  admin: {
    useAsTitle: 'playerName',
    defaultColumns: ['playerName', 'lessonId', 'gearOption', 'slotDate', 'status'],
  },
  access: {
    create: nobody,
    read: editorsOnly,
    update: editorsOnly,
    delete: editorsOnly,
  },
  fields: [
    { name: 'playerName', type: 'text', required: true, maxLength: 80 },
    { name: 'email', type: 'email', required: true },
    {
      name: 'lessonId',
      type: 'select',
      required: true,
      options: [
        { label: 'Starter Lesson (60 min)', value: 'starter' },
        { label: 'Group Coaching (60 min)', value: 'group' },
        { label: 'Match Tactics Clinic (90 min)', value: 'tactics' },
      ],
    },
    {
      name: 'gearOption',
      type: 'select',
      required: true,
      defaultValue: 'none',
      options: [
        { label: 'Lesson only', value: 'none' },
        { label: 'Lesson + gear', value: 'included' },
      ],
    },
    { name: 'totalPrice', type: 'number', required: true, min: 0 },
    {
      name: 'slotDate',
      type: 'text',
      required: true,
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'pending',
      options: [
        { label: 'Pending', value: 'pending' },
        { label: 'Confirmed', value: 'confirmed' },
        { label: 'Cancelled', value: 'cancelled' },
      ],
    },
    { name: 'notes', type: 'textarea', maxLength: 400 },
  ],
}