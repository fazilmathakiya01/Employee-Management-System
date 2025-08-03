const employees = [
    {
      id: 1,
      email: "employee1@example.com",
      password: "123",
      tasks: [
        {
          title: "Submit Report",
          description: "Submit weekly progress report",
          date: "2025-07-28",
          active: true,
          newTask: true,
          complete: false,
          failed: false
        },
        {
          title: "Team Meeting",
          description: "Attend project kickoff meeting",
          date: "2025-07-29",
          active: false,
          newTask: false,
          complete: true,
          failed: false
        },
        {
          title: "Fix Bugs",
          description: "Resolve issues from sprint backlog",
          date: "2025-07-30",
          active: true,
          newTask: false,
          complete: false,
          failed: false
        }
      ]
    },
    {
      id: 2,
      email: "employee2@example.com",
      password: "123",
      tasks: [
        {
          title: "Client Feedback",
          description: "Gather feedback from client review",
          date: "2025-07-28",
          active: false,
          newTask: true,
          complete: false,
          failed: false
        },
        {
          title: "Update Documentation",
          description: "Update API documentation",
          date: "2025-07-29",
          active: false,
          newTask: false,
          complete: true,
          failed: false
        },
        {
          title: "Backup Database",
          description: "Perform full DB backup",
          date: "2025-07-30",
          active: true,
          newTask: false,
          complete: false,
          failed: false
        }
      ]
    },
    {
      id: 3,
      email: "employee3@example.com",
      password: "123",
      tasks: [
        {
          title: "Design Review",
          description: "Review new UI designs",
          date: "2025-07-28",
          active: true,
          newTask: true,
          complete: false,
          failed: false
        },
        {
          title: "Fix Layout",
          description: "Fix responsive layout bugs",
          date: "2025-07-29",
          active: true,
          newTask: false,
          complete: false,
          failed: false
        },
        {
          title: "Deploy Build",
          description: "Deploy the latest frontend build",
          date: "2025-07-30",
          active: false,
          newTask: false,
          complete: true,
          failed: false
        }
      ]
    },
    {
      id: 4,
      email: "employee4@example.com",
      password: "123",
      tasks: [
        {
          title: "Security Audit",
          description: "Conduct internal security checks",
          date: "2025-07-28",
          active: false,
          newTask: false,
          complete: true,
          failed: false
        },
        {
          title: "Write Tests",
          description: "Write unit tests for new module",
          date: "2025-07-29",
          active: true,
          newTask: true,
          complete: false,
          failed: false
        },
        {
          title: "Code Review",
          description: "Review teammate’s PR",
          date: "2025-07-30",
          active: true,
          newTask: false,
          complete: false,
          failed: false
        }
      ]
    },
    {
      id: 5,
      email: "employee5@example.com",
      password: "123",
      tasks: [
        {
          title: "Database Cleanup",
          description: "Remove old logs from DB",
          date: "2025-07-28",
          active: true,
          newTask: true,
          complete: false,
          failed: false
        },
        {
          title: "Meeting Notes",
          description: "Summarize team meeting notes",
          date: "2025-07-29",
          active: false,
          newTask: false,
          complete: true,
          failed: false
        },
        {
          title: "Late Submission",
          description: "Missed deadline for documentation",
          date: "2025-07-25",
          active: false,
          newTask: false,
          complete: false,
          failed: true
        }
      ]
    }
  ];
  
  const admin = [
    {
      id: 101,
      email: "admin@example.com",
      password: "123"
    }
  ];

  
export const setLocalStorage = ()=>{
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))
}

export const getLocalStorage = ()=>{
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))
    
    return {employees, admin}
}