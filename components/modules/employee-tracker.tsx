"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Trash2, Edit2, Award } from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface Employee {
  id: number
  name: string
  role: string
  attendance: number
  tasksCompleted: number
  hoursWorked: number
  department: string
}

export function EmployeeTracker() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [sortBy, setSortBy] = useState<"attendance" | "tasks" | "name">("attendance")

  const [openAdd, setOpenAdd] = useState(false)
  const [newEmp, setNewEmp] = useState({
    name: "",
    role: "",
    attendance: 0,
    tasksCompleted: 0,
    hoursWorked: 0,
    department: "",
  })

  // -----------------------------------------
  // FETCH EMPLOYEES
  // -----------------------------------------
  const fetchEmployees = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/employees")
      if (!res.ok) {
        console.error("Fetch failed:", res.status)
        return
      }
      const data = await res.json()
      setEmployees(data)
    } catch (err) {
      console.error("Error fetching employees:", err)
    }
  }

  useEffect(() => {
    fetchEmployees()
  }, [])

  // -----------------------------------------
  // ADD EMPLOYEE
  // -----------------------------------------
  const createEmployee = async () => {
    const res = await fetch("http://localhost:8080/api/employees", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newEmp),
    })

    if (res.ok) {
      setOpenAdd(false)
      setNewEmp({
        name: "",
        role: "",
        attendance: 0,
        tasksCompleted: 0,
        hoursWorked: 0,
        department: "",
      })
      fetchEmployees()
    } else {
      alert("Failed to add employee")
    }
  }

  // -----------------------------------------
  // DELETE EMPLOYEE
  // -----------------------------------------
  const deleteEmployee = async (id: number) => {
    await fetch(`http://localhost:8080/api/employees/${id}`, { method: "DELETE" })
    fetchEmployees()
  }

  // -----------------------------------------
  // SORTING LOGIC
  // -----------------------------------------
  const sortedEmployees = [...employees].sort((a, b) => {
    if (sortBy === "attendance") return b.attendance - a.attendance
    if (sortBy === "tasks") return b.tasksCompleted - a.tasksCompleted
    return a.name.localeCompare(b.name)
  })

  const avgAttendance = employees.length
    ? (employees.reduce((sum, emp) => sum + emp.attendance, 0) / employees.length).toFixed(1)
    : 0

  const totalTasks = employees.reduce((sum, emp) => sum + emp.tasksCompleted, 0)

  const performanceTrend = [
    { week: "Week 1", attendance: 92 },
    { week: "Week 2", attendance: 94 },
    { week: "Week 3", attendance: 96 },
    { week: "Week 4", attendance: 97 },
  ]

  const getBadge = (attendance: number) => {
    if (attendance >= 95) return "bg-green-100 text-green-800"
    if (attendance >= 85) return "bg-blue-100 text-blue-800"
    return "bg-yellow-100 text-yellow-800"
  }

  return (
    <div className="p-8 space-y-8">
      {/* HEADER */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-bold">Employee Attendance Tracker</h1>
          <p className="text-muted-foreground">Monitor attendance & productivity.</p>
        </div>
        <Button className="gap-2" onClick={() => setOpenAdd(true)}>
          <Plus className="w-4 h-4" />
          Add Employee
        </Button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-8 shadow-md rounded-xl">
          <p className="text-sm text-muted-foreground mb-2">Total Employees</p>
          <p className="text-5xl font-bold">{employees.length}</p>
        </Card>

        <Card className="p-8 shadow-md rounded-xl">
          <p className="text-sm text-muted-foreground mb-2">Avg Attendance</p>
          <p className="text-5xl font-bold">{avgAttendance}%</p>
        </Card>

        <Card className="p-8 shadow-md rounded-xl">
          <p className="text-sm text-muted-foreground mb-2">Total Tasks Completed</p>
          <p className="text-5xl font-bold">{totalTasks}</p>
        </Card>
      </div>

      {/* TABS */}
      <Tabs defaultValue="overview">
        <TabsList className="grid grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="performance">Attendance Trend</TabsTrigger>
          <TabsTrigger value="details">Details</TabsTrigger>
        </TabsList>

        {/* OVERVIEW TAB */}
        <TabsContent value="overview">
          <Card className="overflow-hidden">
            <div className="p-6 border-b flex justify-between">
              <h2 className="font-semibold">Employee Rankings</h2>

              <div className="flex gap-2">
                {["attendance", "tasks", "name"].map((sort) => (
                  <Button
                    key={sort}
                    variant={sortBy === sort ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSortBy(sort as any)}
                    className="capitalize"
                  >
                    {sort}
                  </Button>
                ))}
              </div>
            </div>

            {/* TABLE */}
            <table className="w-full">
              <thead className="bg-muted border-b">
                <tr>
                  <th className="px-6 py-3 w-24 text-left">Rank</th>
                  <th className="px-6 py-3 w-48 text-left">Name</th>
                  <th className="px-6 py-3 w-40 text-left">Role</th>
                  <th className="px-6 py-3 w-32 text-center">Attendance</th>
                  <th className="px-6 py-3 w-32 text-center">Tasks</th>
                  <th className="px-6 py-3 w-32 text-center">Action</th>
                </tr>
              </thead>

              <tbody>
                {sortedEmployees.map((emp, i) => (
                  <tr key={emp.id} className="border-t hover:bg-muted/40">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {i < 3 && <Award className="w-4 h-4 text-yellow-600" />}
                        <span className="font-semibold">#{i + 1}</span>
                      </div>
                    </td>

                    <td className="px-6 py-4 font-medium">{emp.name}</td>
                    <td className="px-6 py-4">{emp.role}</td>

                    <td className="px-6 py-4 text-center">
                      <span className={`px-2 py-1 rounded font-semibold ${getBadge(emp.attendance)}`}>
                        {emp.attendance}%
                      </span>
                    </td>

                    <td className="px-6 py-4 text-center font-medium">{emp.tasksCompleted}</td>

                    <td className="px-6 py-4 text-center">
                      <div className="flex justify-center gap-2">
                        <Button variant="ghost" size="sm">
                          <Edit2 className="w-4 h-4" />
                        </Button>

                        <Button variant="ghost" size="sm" onClick={() => deleteEmployee(emp.id)}>
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </TabsContent>

        {/* TREND TAB */}
        <TabsContent value="performance">
          <Card className="p-6">
            <h2 className="font-semibold mb-4">Attendance Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="attendance" stroke="#4F46E5" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </TabsContent>

        {/* DETAILS TAB */}
        <TabsContent value="details">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {employees.map((emp) => (
              <Card key={emp.id} className="p-6">
                <div className="flex justify-between mb-4">
                  <div>
                    <h3 className="font-semibold">{emp.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {emp.role} • {emp.department}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-2xl font-bold">{emp.attendance}%</p>
                    <p className="text-xs text-muted-foreground">Attendance</p>
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Tasks Completed:</span>
                    <span className="font-semibold">{emp.tasksCompleted}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Hours Worked:</span>
                    <span>{emp.hoursWorked}h</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* ADD EMPLOYEE DIALOG */}
      <Dialog open={openAdd} onOpenChange={setOpenAdd}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Employee</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            {/* NAME */}
            <div>
              <Label>Name</Label>
              <Input
                value={newEmp.name}
                onChange={(e) => setNewEmp({ ...newEmp, name: e.target.value })}
              />
            </div>

            {/* ROLE */}
            <div>
              <Label>Role</Label>
              <Input
                value={newEmp.role}
                onChange={(e) => setNewEmp({ ...newEmp, role: e.target.value })}
              />
            </div>

            {/* DEPARTMENT */}
            <div>
              <Label>Department</Label>
              <Input
                value={newEmp.department}
                onChange={(e) => setNewEmp({ ...newEmp, department: e.target.value })}
              />
            </div>

            {/* ATTENDANCE */}
            <div>
              <Label>Attendance (%)</Label>
              <Input
                type="number"
                value={newEmp.attendance}
                onChange={(e) => setNewEmp({ ...newEmp, attendance: Number(e.target.value) })}
              />
            </div>

            {/* TASKS */}
            <div>
              <Label>Tasks Completed</Label>
              <Input
                type="number"
                value={newEmp.tasksCompleted}
                onChange={(e) =>
                  setNewEmp({ ...newEmp, tasksCompleted: Number(e.target.value) })
                }
              />
            </div>

            {/* HOURS */}
            <div>
              <Label>Hours Worked</Label>
              <Input
                type="number"
                value={newEmp.hoursWorked}
                onChange={(e) =>
                  setNewEmp({ ...newEmp, hoursWorked: Number(e.target.value) })
                }
              />
            </div>

            <Button className="w-full" onClick={createEmployee}>
              Save
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
