import { useState } from "react";
import RoleBasedHeader from "@/components/layout/RoleBasedHeader";
import AdminSidebar from "@/components/layout/AdminSidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  Plus, 
  Users, 
  BookOpen, 
  Bell, 
  Calendar,
  BarChart3,
  Settings,
  UserPlus,
  Trash2,
  Edit
} from "lucide-react";

const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState("dashboard");

  const adminStats = [
    {
      title: "Total Students",
      value: "1,247",
      change: "+12% this month",
      icon: Users,
      color: "primary"
    },
    {
      title: "Active Teachers",
      value: "67",
      change: "+3 new this week",
      icon: UserPlus,
      color: "success"
    },
    {
      title: "Active Courses",
      value: "45",
      change: "Across all departments",
      icon: BookOpen,
      color: "warning"
    },
    {
      title: "System Notices",
      value: "8",
      change: "Active announcements",
      icon: Bell,
      color: "success"
    }
  ];

  const users = [
    { id: "1", name: "John Doe", email: "john@edu.com", role: "Student", class: "E3-S1", status: "Active" },
    { id: "2", name: "Dr. Sarah Smith", email: "sarah@edu.com", role: "Teacher", department: "CS", status: "Active" },
    { id: "3", name: "Mike Johnson", email: "mike@edu.com", role: "Student", class: "E3-S1", status: "Inactive" },
    { id: "4", name: "Prof. Brown", email: "brown@edu.com", role: "Teacher", department: "IT", status: "Active" }
  ];

  const courses = [
    { id: "1", name: "Data Structures & Algorithms", teacher: "Dr. Smith", students: 45, status: "Active" },
    { id: "2", name: "Database Management", teacher: "Prof. Johnson", students: 50, status: "Active" },
    { id: "3", name: "Computer Networks", teacher: "Dr. Brown", students: 48, status: "Active" }
  ];

  const renderContent = () => {
    switch (activeSection) {
      case "dashboard":
        return (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
              <p className="text-muted-foreground">System overview and management</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              {adminStats.map((stat, index) => {
                const Icon = stat.icon;
                
                return (
                  <div key={index} className="card-academic p-6 hover:scale-105 transition-transform">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground mb-1">
                          {stat.title}
                        </p>
                        <p className="text-2xl font-bold text-foreground">
                          {stat.value}
                        </p>
                      </div>
                      <div className={`p-3 rounded-lg ${
                        stat.color === 'success' ? 'bg-success-light' :
                        stat.color === 'warning' ? 'bg-warning-light' :
                        stat.color === 'primary' ? 'bg-primary/10' : 'bg-muted'
                      }`}>
                        <Icon className={`h-6 w-6 ${
                          stat.color === 'success' ? 'text-success' :
                          stat.color === 'warning' ? 'text-warning' :
                          stat.color === 'primary' ? 'text-primary' : 'text-muted-foreground'
                        }`} />
                      </div>
                    </div>
                    <div className="mt-4">
                      <span className="text-sm text-muted-foreground">
                        {stat.change}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold">Recent User Activity</h2>
                  <Button size="sm" onClick={() => setActiveSection("users")}>
                    View All
                  </Button>
                </div>
                <div className="space-y-3">
                  {users.slice(0, 4).map((user) => (
                    <div key={user.id} className="card-academic p-4 flex items-center justify-between">
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={user.role === 'Student' ? 'bg-primary/10 text-primary' : 'bg-success/10 text-success'}>
                          {user.role}
                        </Badge>
                        <Badge className={user.status === 'Active' ? 'status-present' : 'bg-muted text-muted-foreground'}>
                          {user.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold">Quick Actions</h2>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Button 
                    className="h-20 flex-col"
                    onClick={() => setActiveSection("create-course")}
                  >
                    <Plus className="h-6 w-6 mb-2" />
                    Create Course
                  </Button>
                  <Button 
                    className="h-20 flex-col"
                    onClick={() => setActiveSection("users")}
                  >
                    <UserPlus className="h-6 w-6 mb-2" />
                    Add User
                  </Button>
                  <Button 
                    className="h-20 flex-col"
                    onClick={() => setActiveSection("notices")}
                  >
                    <Bell className="h-6 w-6 mb-2" />
                    Post Notice
                  </Button>
                  <Button 
                    className="h-20 flex-col"
                    onClick={() => setActiveSection("timetable")}
                  >
                    <Calendar className="h-6 w-6 mb-2" />
                    Manage Schedule
                  </Button>
                </div>
              </div>
            </div>
          </div>
        );

      case "users":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold text-foreground">User Management</h1>
              <Button className="btn-primary">
                <UserPlus className="h-4 w-4 mr-2" />
                Add New User
              </Button>
            </div>
            
            <Card>
              <CardHeader>
                <CardTitle>All Users</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {users.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center space-x-4">
                          <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                          </div>
                          <Badge className={user.role === 'Student' ? 'bg-primary/10 text-primary' : 
                                          user.role === 'Teacher' ? 'bg-success/10 text-success' : 
                                          'bg-warning/10 text-warning'}>
                            {user.role}
                          </Badge>
                          <span className="text-sm text-muted-foreground">
                            {user.class || user.department}
                          </span>
                          <Badge className={user.status === 'Active' ? 'status-present' : 'bg-muted text-muted-foreground'}>
                            {user.status}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case "create-course":
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-foreground">Create New Course</h1>
            <Card>
              <CardHeader>
                <CardTitle>Course Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="courseName">Course Name</Label>
                    <Input id="courseName" placeholder="e.g., Data Structures & Algorithms" />
                  </div>
                  <div>
                    <Label htmlFor="courseCode">Course Code</Label>
                    <Input id="courseCode" placeholder="e.g., CSE101" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="description">Course Description</Label>
                  <Textarea id="description" placeholder="Brief description of the course" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="teacher">Assign Teacher</Label>
                    <select className="w-full p-2 border rounded-lg">
                      <option>Select Teacher</option>
                      <option>Dr. Sarah Smith</option>
                      <option>Prof. Johnson</option>
                      <option>Dr. Brown</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="credits">Credits</Label>
                    <Input id="credits" type="number" placeholder="3" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="semester">Semester</Label>
                    <select className="w-full p-2 border rounded-lg">
                      <option>Semester 1</option>
                      <option>Semester 2</option>
                      <option>Semester 3</option>
                      <option>Semester 4</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="class">Class</Label>
                    <select className="w-full p-2 border rounded-lg">
                      <option>E3-S1</option>
                      <option>E3-S2</option>
                      <option>E4-S1</option>
                      <option>E4-S2</option>
                    </select>
                  </div>
                </div>
                <Button className="w-full">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Create Course
                </Button>
              </CardContent>
            </Card>
          </div>
        );

      case "notices":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold text-foreground">Notice Management</h1>
              <Button className="btn-primary">
                <Plus className="h-4 w-4 mr-2" />
                Create Notice
              </Button>
            </div>
            
            <Card>
              <CardHeader>
                <CardTitle>Create New Notice</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="noticeTitle">Notice Title</Label>
                  <Input id="noticeTitle" placeholder="Enter notice title" />
                </div>
                <div>
                  <Label htmlFor="noticeContent">Content</Label>
                  <Textarea id="noticeContent" placeholder="Notice content..." rows={4} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="priority">Priority</Label>
                    <select className="w-full p-2 border rounded-lg">
                      <option>Normal</option>
                      <option>Important</option>
                      <option>Urgent</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="targetAudience">Target Audience</Label>
                    <select className="w-full p-2 border rounded-lg">
                      <option>All Users</option>
                      <option>Students Only</option>
                      <option>Teachers Only</option>
                      <option>Specific Class</option>
                    </select>
                  </div>
                </div>
                <Button>
                  <Bell className="h-4 w-4 mr-2" />
                  Publish Notice
                </Button>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return (
          <div className="flex items-center justify-center h-64">
            <p className="text-muted-foreground">
              {activeSection.charAt(0).toUpperCase() + activeSection.slice(1)} section coming soon...
            </p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <RoleBasedHeader />
      <div className="flex">
        <AdminSidebar activeSection={activeSection} onSectionChange={setActiveSection} />
        <main className="flex-1 p-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;