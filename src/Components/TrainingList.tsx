import { useState, useEffect } from "react";
import type { TrainingWithCustomer } from "../types";
import { getTrainingsWithCustomers } from "../trainerapi";
import type { GridColDef } from "@mui/x-data-grid";
import { DataGrid } from "@mui/x-data-grid";
import TextField from "@mui/material/TextField";
import dayjs from "dayjs";

// pp.kk.vvvv hh:mm
const formatDate = (value: string) => {
  if (!value) return '';
  return dayjs(value).format('DD.MM.YYYY HH:mm');
};

function TrainingList() {
  const [trainings, setTrainings] = useState<TrainingWithCustomer[] | null>();
  const [search, setSearch] = useState("");

  const columns: GridColDef<TrainingWithCustomer>[] = [
        {field: 'date', headerName: 'Date', flex: 1.2, minWidth: 160,
            valueFormatter: (value: string) => formatDate(value)},
        {field: 'activity', headerName: 'Activity', flex: 1.4, minWidth: 140},
        {field: 'duration', headerName: 'Duration (min)', flex: 0.8, minWidth: 110},
        {field: 'customer', headerName: 'Customer', flex: 1.4, minWidth: 160,
            valueGetter: (_value, row) =>
                row.customer ? `${row.customer.firstname} ${row.customer.lastname}` : ''},
    ]

  const fetchTrainings = () => {
        getTrainingsWithCustomers()
        .then(data => setTrainings(data))
        .catch(err => console.error(err))
    }

    useEffect(() => {
        fetchTrainings();
    }, [])

  // filter on the customer's last name
  const filteredTrainings = (trainings || []).filter(training =>
    (training.customer?.lastname ?? '').toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <>
      <div style={{width: '100%', paddingTop: 70}}>
          <TextField
          label="Search by last name"
          size="small"
          value={search}
          onChange={e => setSearch(e.target.value)}
          sx={{mb: 2, minWidth: 260}}
          />
      </div>
      <div style={{width: '100%', height: 500}}>
          <DataGrid
          rows={filteredTrainings}
          columns={columns}
          autoPageSize
          getRowId={row => row.id}
          />
      </div>
    </>
  )
}

export default TrainingList
