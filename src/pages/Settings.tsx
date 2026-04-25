import { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Alert,
} from "@mui/material";

// Defining an interface for form state makes it easy to lift into Context later
interface DateRange {
  startDate: string;

  endDate: string;
}

export default function Settings() {
  const [range, setRange] = useState<DateRange>({
    startDate: "2024-01-01",
    endDate: "2024-12-31",
  });
  const [saved, setSaved] = useState<boolean>(false);

  // React.ChangeEvent<HTMLInputElement> types the event object fully.
  // e.target.name must match a key of DateRange — enforced at runtime by the name prop.
  function handleChange(e: React.ChangeEvent<HTMLInputElement>): void {
    const { name, value } = e.target;

    setRange((prev) => ({ ...prev, [name]: value }));
  }

  function handleSave(): void {
    localStorage.setItem("swDateRange", JSON.stringify(range));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <Box sx={{ p: 4, maxWidth: 480 }}>
      <Typography variant="h4" gutterBottom>
        Settings
      </Typography>

      <Paper sx={{ p: 3, display: "flex", flexDirection: "column", gap: 2 }}>
        <TextField
          label="Start Date"
          type="date"
          name="startDate"
          value={range.startDate}
          onChange={handleChange}
          slotProps={{ inputLabel: { shrink: true } }}
        />
        <TextField
          label="End Date"
          type="date"
          name="endDate"
          value={range.endDate}
          onChange={handleChange}
          slotProps={{ inputLabel: { shrink: true } }}
        />
        <Button variant="contained" onClick={handleSave}>
          Save
        </Button>
        {saved && <Alert severity="success">Saved!</Alert>}
      </Paper>
    </Box>
  );
}
