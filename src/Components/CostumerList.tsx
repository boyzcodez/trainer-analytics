import { useState, useEffect } from "react";
import type { CostumerData } from "../types";
import { getCustomers, deleteCustomer } from "../trainerapi";
import type { GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import { DataGrid } from "@mui/x-data-grid";
import IconButton from "@mui/material/IconButton";
import Snackbar from "@mui/material/Snackbar";
import DeleteIcon from "@mui/icons-material/Delete";

function CostumerList() {
  const [costumers, setCostumers] = useState<CostumerData[] | null>();
    const [open, setOpen] = useState(false);

  const columns: GridColDef[] = [
        {field: 'firstname', headerName: 'First Name', flex: 1, minWidth: 110},
        {field: 'lastname', headerName: 'Last Name', flex: 1, minWidth: 110},
        {field: 'email', headerName: 'Email', flex: 1.6, minWidth: 200},
        {field: 'phone' , headerName: 'Phone', flex: 1, minWidth: 120},
        {field: 'streetaddress', headerName: 'Address', flex: 1.4, minWidth: 160},
        {field: 'postcode', headerName: 'Postcode', flex: 0.7, minWidth: 90},
        {field: '_links.self.href', headerName: '', renderCell: (params: GridRenderCellParams) => 
            <IconButton onClick={() => handleDelete(params.row._links.self.href)}>
                <DeleteIcon color="error"/>
            </IconButton>
        }
    ]

  const fetchCostumers = () => {
        getCustomers()
        .then(data => setCostumers(data._embedded.customers))
        .catch(err => console.error(err))
    }

  const handleDelete = (url: string) => {
        if (window.confirm("Are you sure?")) {
            deleteCustomer(url)
            .then(() => {
                fetchCostumers()
                setOpen(true)
            })
            .catch(err => console.error(err))
        }
        
    }

  useEffect(() => {
      fetchCostumers();
  }, [])

  return (
    <>
      <div style={{width: '100%', height: 500, paddingTop: 70}}>
          <DataGrid
          rows={costumers || []}
          columns={columns}
          autoPageSize
          getRowId={row => row._links.self.href}
          />
      </div>
      <Snackbar
        open={open}
        message="Costumer deleted successfully"
        autoHideDuration={3000}
        onClose={() => setOpen(false)}
        />
    </>
  )
}

export default CostumerList
