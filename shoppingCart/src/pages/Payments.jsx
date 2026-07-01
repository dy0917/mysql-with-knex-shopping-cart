import { useContext, useEffect } from "react";
import { useNavigate } from "react-router";
import * as React from "react";
import { AuthContext } from "../contexts/AuthContext";

import { DataGrid } from "@mui/x-data-grid";
import { PaymentsContext } from "../contexts/PaymentsContext";
import { Container } from "@mui/material";
import axios from "axios";

function ItemCell(props) {
  const {
    row: { paymentItems },
  } = props;
  return <>{paymentItems.length}</>;
}

const columns = [
  { field: "id", headerName: "Order #", width: 200 },
  {
    field: "total items",
    headerName: "Total items",
    renderCell: (params) => <ItemCell {...params} />,
    width: 150,
    valueGetter: (value, row) => row.monthlyDownloads,
  },
  { field: "totalAmount", headerName: "Total", width: 300 },
];

export default function Payments() {
  const navigate = useNavigate();
  const { auth } = useContext(AuthContext);
  const { paymentsState, paymentDispatch } = useContext(PaymentsContext);
  const handleEvent = (params) => {
    navigate(`/orders/${params.row.id}`);
  };
  useEffect(() => {
    const loadPayments = async () => {
      const userId = auth?.user?.id;
      if (!userId) {
        return;
      }
      const payments = await axios.get(`http://localhost:3000/api/payments/${userId}`);
      paymentDispatch({ type: "setPayments", payload: payments.data });
    };
    loadPayments();
  }, [auth]);

  return (
    <Container>
      <DataGrid
        onRowClick={handleEvent}
        rows={paymentsState.payments}
        columns={columns}
        hideFooterPagination
        hideFooterSelectedRowCount
      />
    </Container>
  );
}
