import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Task, TaskStatus } from '../types';

interface GetTasksParams {
  userId: string;
  status?: TaskStatus;
}

export const tasksApi = createApi({
  reducerPath: 'tasksApi',

  baseQuery: fetchBaseQuery({
    baseUrl: `${import.meta.env.BASE_URL}api/`,
  }),
  tagTypes: ['Task'],
  endpoints: build => ({
    getTasks: build.query<Task[], GetTasksParams>({
      query: params => ({
        url: 'tasks',
        params,
      }),
      providesTags: (tasks = []) => [
            { type: 'Task', id: 'LIST' },
            ...tasks.map(task => ({
                type: 'Task' as const,
                id: task.id,
            })),
        ],
    }),
    getTask: build.query<Task, string>({
      query: id => `tasks/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Task', id }],
    }),

    updateTask: build.mutation<Task, { id: string; title?: string; status?: TaskStatus }>({
        query: ({ id, ...patch }) => ({
            url: `tasks/${id}`,
            method: 'PATCH',
            body: patch,
        }),
        invalidatesTags: (_result, error, { id }) => error ? [] : [{ type: 'Task', id }, { type: 'Task', id: 'LIST' }],
    }),

    addTask: build.mutation<Task, Omit<Task, 'id'>>({
        query: task => ({
            url: 'tasks',
            method: 'POST',
            body: task,
        }),

        invalidatesTags: (_result, error) =>
            error ? [] : [{ type: 'Task', id: 'LIST' }],
        }),

    deleteTask: build.mutation<void, string>({
        query: id => ({
            url: `tasks/${id}`,
            method: 'DELETE',
        }),
        invalidatesTags: (_result, error, id) =>
            error ? [] : [
                { type: 'Task', id },
                { type: 'Task', id: 'LIST' },
            ],
    }),
  }),
});

export const { useGetTasksQuery, useGetTaskQuery, useUpdateTaskMutation, useAddTaskMutation, useDeleteTaskMutation } = tasksApi;