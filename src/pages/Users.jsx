import { useState } from "react";
import {
  Typography,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Button,
  Chip,
  Stack,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import PageWrapper from "../components/PageWrapper";


const initialUsers = [
  { id: 1, name: "Rahul Kumar", email: "rahul@cu.edu", role: "Student", status: "Active" },
  { id: 2, name: "Priya Sharma", email: "priya@cu.edu", role: "Admin", status: "Active" },
];

export default function Users() {
  const [users, setUsers] = useState(initialUsers);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
  });

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase()) ||
    user.role.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddUser = () => {
    const newUser = {
      id: users.length + 1,
      ...formData,
      status: "Active",
    };

    setUsers([...users, newUser]);
    setFormData({ name: "", email: "", role: "" });
    setOpen(false);
  };

  const handleDeleteUser = (userId) => {
    setUsers(users.filter((user) => user.id !== userId));
  };

  return (
    <PageWrapper>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        spacing={2}
        mb={2}
      >
        <Typography variant="h4">Users Management</Typography>
        <Stack direction="row" spacing={1}>
          <TextField
            size="small"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Button
            variant="contained"
            onClick={() => setOpen(true)}
          >
            + Add User
          </Button>
        </Stack>
      </Stack>

      <Card>
        <CardContent>
            <TextField
             placeholder="Search users..."
             size="small"
             sx={{ mb: 2 }}
             />
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><b>Name</b></TableCell>
                <TableCell><b>Email</b></TableCell>
                <TableCell><b>Role</b></TableCell>
                <TableCell><b>Status</b></TableCell>
                <TableCell><b>Actions</b></TableCell>
              </TableRow>
            </TableHead>

      <TableBody>
        {filteredUsers.length === 0 ? (
          <TableRow>
            <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
              <Typography color="textSecondary">
                No users found
              </Typography>
            </TableCell>
          </TableRow>
        ) : (
          filteredUsers.map((user) => (
            <TableRow
              key={user.id}
              hover
              sx={{
                transition: "0.2s",
                "&:hover": { backgroundColor: "#f9f9f9" },
              }}
            >
              <TableCell>{user.name}</TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>{user.role}</TableCell>
              <TableCell>
                <Chip
                  label={user.status}
                  color={user.status === "Active" ? "success" : "default"}
                  size="small"
                />
              </TableCell>
              <TableCell>
                <Button
                  size="small"
                  color="error"
                  onClick={() => handleDeleteUser(user.id)}
                >
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Add New User</DialogTitle>

        <DialogContent sx={{ minWidth: 350 }}>
          <TextField
            label="Name"
            fullWidth
            margin="normal"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
          />

          <TextField
            label="Email"
            fullWidth
            margin="normal"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />

          <TextField
            label="Role"
            fullWidth
            margin="normal"
            value={formData.role}
            onChange={(e) =>
              setFormData({ ...formData, role: e.target.value })
            }
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            sx={{ bgcolor: "#c00000" }}
            onClick={handleAddUser}
          >
            Add
          </Button>
        </DialogActions>
      </Dialog>
    </PageWrapper>
  );
}
