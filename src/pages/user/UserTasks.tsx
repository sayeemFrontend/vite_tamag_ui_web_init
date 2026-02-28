import { useState, useEffect } from 'react';
import { YStack, XStack } from '@tamagui/stacks';
import { Card } from '@tamagui/card';
import { H1, Paragraph } from '@tamagui/text';
import { Button } from '@tamagui/button';
import { Checkbox } from '@tamagui/checkbox';

interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  status: 'pending' | 'in_progress' | 'completed';
  dueDate: string;
  assignedBy: string;
  relatedTo?: string;
}

export const UserTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'in_progress' | 'completed'>('all');

  useEffect(() => {
    // Mock data - replace with API call
    const mockTasks: Task[] = [
      {
        id: 'T001',
        title: 'Review complaint C045',
        description: 'Review and assign the water supply complaint from Sector 12',
        priority: 'high',
        status: 'pending',
        dueDate: '2026-03-02',
        assignedBy: 'Office Manager',
        relatedTo: 'Complaint C045'
      },
      {
        id: 'T002',
        title: 'Prepare weekly report',
        description: 'Compile weekly complaint statistics and resolution metrics',
        priority: 'medium',
        status: 'in_progress',
        dueDate: '2026-03-05',
        assignedBy: 'MP Office'
      },
      {
        id: 'T003',
        title: 'Follow up on resolved complaints',
        description: 'Contact citizens for feedback on recently resolved complaints',
        priority: 'low',
        status: 'pending',
        dueDate: '2026-03-10',
        assignedBy: 'Office Manager'
      },
      {
        id: 'T004',
        title: 'Organize community meeting',
        description: 'Arrange meeting with residents of Sector 5 regarding infrastructure',
        priority: 'high',
        status: 'completed',
        dueDate: '2026-02-25',
        assignedBy: 'MP Office'
      }
    ];
    setTasks(mockTasks);
  }, []);

  const filteredTasks = filter === 'all' ? tasks : tasks.filter(t => t.status === filter);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '$red10';
      case 'medium': return '$orange10';
      case 'low': return '$blue10';
      default: return '$gray10';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return '$green10';
      case 'in_progress': return '$orange10';
      case 'pending': return '$gray10';
      default: return '$gray10';
    }
  };

  const toggleTaskStatus = (taskId: string) => {
    setTasks(tasks.map(task => {
      if (task.id === taskId) {
        const newStatus = task.status === 'completed' ? 'pending' : 
                         task.status === 'pending' ? 'in_progress' : 'completed';
        return { ...task, status: newStatus };
      }
      return task;
    }));
  };

  return (
    <YStack gap="$4">
      <Card elevation={2} padding="$4">
        <YStack gap="$2">
          <H1>My Tasks</H1>
          <Paragraph color="$gray11">
            Manage your assigned tasks and deadlines
          </Paragraph>
        </YStack>
      </Card>

      {/* Filters */}
      <Card elevation={2} padding="$4">
        <XStack gap="$3" flexWrap="wrap">
          <Button
            size="$3"
            theme={filter === 'all' ? 'blue' : undefined}
            onPress={() => setFilter('all')}
          >
            All Tasks ({tasks.length})
          </Button>
          <Button
            size="$3"
            theme={filter === 'pending' ? 'blue' : undefined}
            onPress={() => setFilter('pending')}
          >
            Pending ({tasks.filter(t => t.status === 'pending').length})
          </Button>
          <Button
            size="$3"
            theme={filter === 'in_progress' ? 'blue' : undefined}
            onPress={() => setFilter('in_progress')}
          >
            In Progress ({tasks.filter(t => t.status === 'in_progress').length})
          </Button>
          <Button
            size="$3"
            theme={filter === 'completed' ? 'blue' : undefined}
            onPress={() => setFilter('completed')}
          >
            Completed ({tasks.filter(t => t.status === 'completed').length})
          </Button>
        </XStack>
      </Card>

      {/* Task List */}
      <YStack gap="$3">
        {filteredTasks.map(task => (
          <Card key={task.id} elevation={2} padding="$4">
            <YStack gap="$3">
              <XStack justifyContent="space-between" alignItems="flex-start">
                <YStack gap="$2" flex={1}>
                  <XStack gap="$2" alignItems="center">
                    <Checkbox
                      checked={task.status === 'completed'}
                      onCheckedChange={() => toggleTaskStatus(task.id)}
                    />
                    <Paragraph fontSize="$6" fontWeight="bold">
                      {task.title}
                    </Paragraph>
                  </XStack>
                  <Paragraph color="$gray11">{task.description}</Paragraph>
                </YStack>
                
                <YStack gap="$2" alignItems="flex-end">
                  <XStack gap="$2">
                    <Card backgroundColor={getPriorityColor(task.priority)} padding="$2">
                      <Paragraph fontSize="$2" color="white">
                        {task.priority.toUpperCase()}
                      </Paragraph>
                    </Card>
                    <Card backgroundColor={getStatusColor(task.status)} padding="$2">
                      <Paragraph fontSize="$2" color="white">
                        {task.status.replace('_', ' ').toUpperCase()}
                      </Paragraph>
                    </Card>
                  </XStack>
                </YStack>
              </XStack>

              <XStack gap="$4" flexWrap="wrap">
                <Paragraph fontSize="$3" color="$gray11">
                  📅 Due: {new Date(task.dueDate).toLocaleDateString()}
                </Paragraph>
                <Paragraph fontSize="$3" color="$gray11">
                  👤 Assigned by: {task.assignedBy}
                </Paragraph>
                {task.relatedTo && (
                  <Paragraph fontSize="$3" color="$blue10">
                    🔗 {task.relatedTo}
                  </Paragraph>
                )}
              </XStack>

              {task.status !== 'completed' && (
                <XStack gap="$2">
                  <Button
                    size="$3"
                    theme="blue"
                    onPress={() => toggleTaskStatus(task.id)}
                  >
                    {task.status === 'pending' ? 'Start Task' : 'Mark Complete'}
                  </Button>
                  <Button size="$3">View Details</Button>
                </XStack>
              )}
            </YStack>
          </Card>
        ))}
      </YStack>

      {filteredTasks.length === 0 && (
        <Card elevation={2} padding="$6">
          <YStack alignItems="center" gap="$2">
            <Paragraph fontSize="$6" color="$gray11">
              No tasks found
            </Paragraph>
            <Paragraph color="$gray11">
              {filter === 'all' ? 'You have no tasks assigned' : `No ${filter.replace('_', ' ')} tasks`}
            </Paragraph>
          </YStack>
        </Card>
      )}
    </YStack>
  );
};
