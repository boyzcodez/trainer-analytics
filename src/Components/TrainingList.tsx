import { useState, useEffect } from "react";
import type { TrainingData } from "../types";
import { getTrainers } from "../trainerapi";
import type { GridColDef } from "@mui/x-data-grid";
import { DataGrid } from "@mui/x-data-grid";

const pad = (n: number) => String(n).padStart(2, '0');

// Formats an ISO date string as dd.mm.yyyy hh:mm
const formatDate = (value: string) => {
  if (!value) return '';
  const date = new Date(value);
  return `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.${date.getFullYear()} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

function TrainingList() {
  const [trainings, setTrainings] = useState<TrainingData[] | null>();

  const columns: GridColDef[] = [
        {field: 'date', headerName: 'Date', flex: 1.2, minWidth: 160,
            valueFormatter: (value: string) => formatDate(value)},
        {field: 'activity', headerName: 'Activity', flex: 1.4, minWidth: 140},
        {field: 'duration', headerName: 'Duration (min)', flex: 0.8, minWidth: 110},
    ]

  const fetchTrainings = () => {
        getTrainers()
        .then(data => setTrainings(data._embedded.trainings))
        .catch(err => console.error(err))
    }

    useEffect(() => {
        fetchTrainings();
    }, [])

  return (
    <>
      <div style={{width: '100%', height: 500, paddingTop: 70}}>
          <DataGrid
          rows={trainings || []}
          columns={columns}
          autoPageSize
          getRowId={row => row._links.self.href}
          />
      </div>
    </>
  )
}

export default TrainingList
