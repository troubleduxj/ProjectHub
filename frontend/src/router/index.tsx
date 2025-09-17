import React, { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import Dashboard from '../pages/Dashboard';

// 懒加载页面组件
const ProjectList = lazy(() => import('../pages/ProjectList'));
const ProjectDetail = lazy(() => import('../pages/ProjectDetail'));
const ProjectMembers = lazy(() => import('../pages/ProjectMembers'));
const ProjectReports = lazy(() => import('../pages/ProjectReports'));
const TaskBoard = lazy(() => import('../pages/TaskBoard'));
const TaskList = lazy(() => import('../pages/TaskList'));
const GanttChart = lazy(() => import('../pages/GanttChart'));
const AdvancedGanttChart = lazy(() => import('../pages/AdvancedGanttChart'));
const Reports = lazy(() => import('../pages/Reports'));
const TimeTracking = lazy(() => import('../pages/TimeTracking'));
const MilestoneManagement = lazy(() => import('../pages/MilestoneManagement'));
const FileManagement = lazy(() => import('../pages/FileManagement'));
const NotificationManagement = lazy(() => import('../pages/NotificationManagement'));

// 加载指示器组件
const LoadingSpinner = () => (
  <div className="flex justify-center items-center h-64">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
  </div>
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: 'dashboard',
        element: <Dashboard />,
      },
      {
        path: 'projects',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <ProjectList />
          </Suspense>
        ),
      },
      {
        path: 'projects/:id',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <ProjectDetail />
          </Suspense>
        ),
      },
      {
        path: 'projects/:id/members',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <ProjectMembers />
          </Suspense>
        ),
      },
      {
        path: 'projects/:id/reports',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <ProjectReports />
          </Suspense>
        ),
      },
      {
        path: 'projects/:id/board',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <TaskBoard />
          </Suspense>
        ),
      },
      {
        path: 'projects/:id/gantt',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <GanttChart />
          </Suspense>
        ),
      },
      {
        path: 'projects/:id/advanced-gantt',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <AdvancedGanttChart />
          </Suspense>
        ),
      },
      {
        path: 'projects/:id/milestones',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <MilestoneManagement />
          </Suspense>
        ),
      },
      {
        path: 'projects/:id/files',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <FileManagement />
          </Suspense>
        ),
      },
      {
        path: 'notifications',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <NotificationManagement />
          </Suspense>
        ),
      },
      {
        path: 'tasks',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <TaskList />
          </Suspense>
        ),
      },
      {
        path: 'reports',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <Reports />
          </Suspense>
        ),
      },
      {
        path: 'time-tracking',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <TimeTracking />
          </Suspense>
        ),
      },
    ],
  },
]);