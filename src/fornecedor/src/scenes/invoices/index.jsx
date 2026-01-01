import { Box, Typography, useTheme } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { tokens } from "../../theme";
import Header from "../../components/Header";
import { format } from 'date-fns';
import { useState } from 'react';
import pdfMake from 'pdfmake/build/pdfmake';


const generateInvoice = (row, callback) => {
  const { id, recurso, cliente, valor, recebido, pago, entrada, saida, metodo } = row;

  const docDefinition = {
    content: [
      {
        columns: [
          {
            text: 'KUMOSI',
            color: 'green',
            width: '*',
            fontSize: 32,
            bold: true,
            alignment: 'left',
            margin: [0, 0, 0, 15],
          },
          [
            {
              text: 'Recibo',
              color: '#333333',
              width: '*',
              fontSize: 20,
              bold: true,
              alignment: 'right',
              margin: [0, 0, 0, 15],
            },
            {
              stack: [
                {
                  columns: [
                    {
                      text: 'Nº',
                      color: '#aaaaab',
                      bold: true,
                      width: '*',
                      fontSize: 10,
                      alignment: 'right',
                    },
                    {
                      text: `${id}`,
                      bold: true,
                      color: '#333333',
                      fontSize: 10,
                      alignment: 'right',
                      width: 100,
                    },
                  ],
                },
                {
                  columns: [
                    {
                      text: 'Data de Entrada',
                      color: '#aaaaab',
                      bold: true,
                      width: '*',
                      fontSize: 10,
                      alignment: 'right',
                    },
                    {
                      text: `${entrada}`,
                      bold: true,
                      color: '#333333',
                      fontSize: 10,
                      alignment: 'right',
                      width: 100,
                    },
                  ],
                },
                {
                  columns: [
                    {
                      text: 'Data de Saída',
                      color: '#aaaaab',
                      bold: true,
                      width: '*',
                      fontSize: 10,
                      alignment: 'right',
                    },
                    {
                      text: `${saida}`,
                      bold: true,
                      color: '#333333',
                      fontSize: 10,
                      alignment: 'right',
                      width: 100,
                    },
                  ],
                },
                {
                  columns: [
                    {
                      text: 'Estado',
                      color: '#aaaaab',
                      bold: true,
                      fontSize: 10,
                      alignment: 'right',
                      width: '*',
                    },
                    {
                      text: `${pago ? 'PAGO' : 'NÃO PAGO'}`,
                      bold: true,
                      fontSize: 12,
                      alignment: 'right',
                      color: pago? 'green' : 'red',
                      width: 100,
                    },
                  ],
                },
                {
                  columns: [
                    {
                      text: 'Método de Pagamento',
                      color: '#aaaaab',
                      bold: true,
                      fontSize: 10,
                      alignment: 'right',
                      width: '*',
                    },
                    {
                      text: `${metodo}`,
                      bold: true,
                      fontSize: 12,
                      alignment: 'right',
                      color: '#33333n3',
                      width: 100,
                    },
                  ],
                },
              ],
            },
          ],
        ],
      },
      {
        columns: [
          {
            text: 'De',
            color: '#aaaaab',
            bold: true,
            fontSize: 12,
            alignment: 'left',
            margin: [0, 20, 0, 5],
          },
          {
            text: 'Para',
            color: '#aaaaab',
            bold: true,
            fontSize: 12,
            alignment: 'left',
            margin: [0, 20, 0, 5],
          },
        ],
      },
      {
        columns: [
          {
            text: 'ISPTEC',
            bold: true,
            color: '#333333',
            alignment: 'left',
          },
          {
            text: `${cliente}`,
            bold: true,
            color: '#333333',
            alignment: 'left',
          },
        ],
      },
      '\n\n',
      {
        width: '100%',
        alignment: 'center',
        text: `Recibo Nº. ${id}`,
        bold: true,
        margin: [0, 10, 0, 10],
        fontSize: 15,
      },
      {
        layout: {
          defaultBorder: false,
          hLineWidth: function(i, node) {
            return 1;
          },
          vLineWidth: function(i, node) {
            return 1;
          },
          hLineColor: function(i, node) {
            if (i === 1 || i === 0) {
              return '#bfdde8';
            }
            return '#eaeaea';
          },
          vLineColor: function(i, node) {
            return '#eaeaea';
          },
          hLineStyle: function(i, node) {
            // if (i === 0 || i === node.table.body.length) {
            return null;
            //}
          },
          // vLineStyle: function (i, node) { return {dash: { length: 10, space: 4 }}; },
          paddingLeft: function(i, node) {
            return 10;
          },
          paddingRight: function(i, node) {
            return 10;
          },
          paddingTop: function(i, node) {
            return 2;
          },
          paddingBottom: function(i, node) {
            return 2;
          },
          fillColor: function(rowIndex, node, columnIndex) {
            return '#fff';
          },
        },
        table: {
          headerRows: 1,
          widths: ['*', 80],
          body: [
            [
              {
                text: 'Descrição do Recurso',
                fillColor: '#eaf2f5',
                border: [false, true, false, true],
                margin: [0, 5, 0, 5],
                textTransform: 'uppercase',
              },
              {
                text: 'Total',
                border: [false, true, false, true],
                alignment: 'right',
                fillColor: '#eaf2f5',
                margin: [0, 5, 0, 5],
                textTransform: 'uppercase',
              },
            ],
            [
              {
                text: `${recurso}`,
                border: [false, false, false, true],
                margin: [0, 5, 0, 5],
                alignment: 'left',
              },
              {
                border: [false, false, false, true],
                text: `${valor}`,
                fillColor: '#f5f5f5',
                alignment: 'right',
                margin: [0, 5, 0, 5],
              },
            ],
          ],
        },
      },
      '\n',
      '\n\n',
      {
        layout: {
          defaultBorder: false,
          hLineWidth: function(i, node) {
            return 1;
          },
          vLineWidth: function(i, node) {
            return 1;
          },
          hLineColor: function(i, node) {
            return '#eaeaea';
          },
          vLineColor: function(i, node) {
            return '#eaeaea';
          },
          hLineStyle: function(i, node) {
            // if (i === 0 || i === node.table.body.length) {
            return null;
            //}
          },
          // vLineStyle: function (i, node) { return {dash: { length: 10, space: 4 }}; },
          paddingLeft: function(i, node) {
            return 10;
          },
          paddingRight: function(i, node) {
            return 10;
          },
          paddingTop: function(i, node) {
            return 3;
          },
          paddingBottom: function(i, node) {
            return 3;
          },
          fillColor: function(rowIndex, node, columnIndex) {
            return '#fff';
          },
        },
        table: {
          headerRows: 1,
          widths: ['*', 'auto'],
          body: [
            [
              {
                text: 'Valor Pago',
                border: [false, true, false, true],
                alignment: 'right',
                margin: [0, 5, 0, 5],
              },
              {
                border: [false, true, false, true],
                text: `${valor}`,
                alignment: 'right',
                fillColor: '#f5f5f5',
                margin: [0, 5, 0, 5],
              },
            ],
            [
              {
                text: 'Valor Recebido',
                border: [false, true, false, true],
                alignment: 'right',
                margin: [0, 5, 0, 5],
              },
              {
                border: [false, true, false, true],
                text: `${recebido}`,
                alignment: 'right',
                fillColor: '#f5f5f5',
                margin: [0, 5, 0, 5],
              },
            ],
            [
              {
                text: 'Valor Total',
                bold: true,
                fontSize: 18,
                alignment: 'right',
                border: [false, false, false, true],
                margin: [0, 5, 0, 5],
              },
              {
                text: `${valor} Kz`,
                bold: true,
                fontSize: 18,
                alignment: 'right',
                border: [false, false, false, true],
                fillColor: '#f5f5f5',
                margin: [0, 5, 0, 5],
              },
            ],
          ],
        },
      },
      '\n\n',
      {
        columns: [
          [{ qr: `${cliente} ${recurso} ${valor} ${entrada}`, fit: '100' }],
        ]
      },
      {
        text: 'Termos e Condições',
        style: 'sectionHeader'
      },

      {
          ul: [
            'Não fazemos reembolso.',
            'Caso tenha destruído algo durante a sua estadia, deve reponsabilizar-se.',
            'Não é permitido a entrada de animais e crianças menores de 10 anos.',
            'Caso  estenda a estadia sem formalizar, será penalizado.',
          ],
      }
    ],
    styles: {
      notesTitle: {
        fontSize: 8,
        bold: true,
        margin: [0, 50, 0, 3],
      },
      notesText: {
        fontSize: 8,
      },
      sectionHeader: {
        bold: true,
        decoration: 'underline',
        fontSize: 12,
        margin: [0, 15,0, 15]          
      }
    },
    defaultStyle: {
      columnGap: 20,
      //font: 'Quicksand',
    },
  };

  pdfMake.createPdf(docDefinition).getBlob(blob => {
    // Create a download link for the PDF
    const fileURL = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = fileURL;
    link.download = `invoice_${recurso}.pdf`;
    link.click();

    // Open the PDF in a new window
    const newWindow = window.open('', '_blank');
    newWindow.document.write(`<iframe width='100%' height='100%' src='${fileURL}'></iframe>`);

    // Call the callback function to indicate that the PDF has been generated
    callback();
  });
};

const RowDetails = ({ row }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <Box
      m="20px"
      p="20px"
      backgroundColor={colors.primary[400]}
      overflow="auto"
    >
      <Typography variant="h3">Recurso: {row.recurso}</Typography>
      <Typography variant="h4">Cliente: {row.cliente}</Typography>
      <Typography variant="h4">Valor Pago: {row.valor} Kz</Typography>
      <Typography variant="h4">Valor Recebido: {row.recebido} Kz</Typography>
      <Typography variant="h4">Pago: {row.pago ? 'Sim' : 'Não'}</Typography>
      <Typography variant="h4">Entrada: {row.data}</Typography>
      <Typography variant="h4">Saída: {row.data}</Typography>
      <Typography variant="h4">Método de Pagamento: {row.metodo}</Typography>
    </Box>
  );
};

const Invoices = () => {
  const [selectedRow, setSelectedRow] = useState(null);

  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  const generateData = () => {
    const data = [];
    const currentDate = new Date();

    for (let i = 1; i <= 10; i++) {
      let a = Math.floor(Math.random() * 300000) + 1;
      let b = a - a*0.15;
      const row = {
        id: i,
        recurso: `Recurso ${i}`,
        cliente: `Cliente ${i}`,
        valor: a,
        recebido: i % 2 === 0 ? b : 0,
        pago: i % 2 === 0 ? true : false,
        entrada: format(
          new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate() - i),
          'dd/MM/yyyy', // ou o formato desejado
        ),
        saida: format(
          new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate() - i),
          'dd/MM/yyyy', // ou o formato desejado
        ),
        metodo: i % 2 === 0 ? 'BaiDirecto' : '',
      };

      data.push(row);
    }

    return data;
  };

  const sampleData = generateData();

  const columns = [
    { field: "id", headerName: "ID" },
    {
      field: "recurso",
      headerName: "Recurso",
      flex: 1,
    },
    {
      field: "cliente",
      headerName: "Cliente",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    {
      field: "valor",
      headerName: "Valor Pago",
      flex: 1,
      renderCell: (params) => (
        <Typography color={colors.greenAccent[500]}>
          {params.row.valor} Kz
        </Typography>
      ),
    },
    {
      field: "recebido",
      headerName: "Valor Recebido",
      flex: 1,
      renderCell: (params) => (
        <Typography color={colors.greenAccent[500]}>
          {params.row.recebido} Kz
        </Typography>
      ),
    },
    {
      field: "pago",
      headerName: "pago",
      flex: 1,
      type: 'boolean',
    },
    {
      field: "entrada",
      headerName: "Entrada",
      flex: 1,
    },
    {
      field: "saida",
      headerName: "Saída",
      flex: 1,
    },
    {
      field: "metodo",
      headerName: "Método de Pagamento",
      flex: 1
    },
    {
      field: "recibo",
      headerName: "Recibo",
      flex: 1,
      renderCell: (params) => (
        <Typography color={colors.blueAccent[500]} onClick={() => generateInvoice(params.row, () => setLoading(false))}>
          Visualizar
        </Typography>
      ),
    },
  ];

  return (
    <Box m="20px">
      <Header title="Reservas" subtitle="Lista de Reservas dos Espaços" />
      <Box
        m="40px 0 0 0"
        height="85vh"
        width = '100%'

        sx={{
          width : '100%',
          "& .MuiDataGrid-root": {
            border: "none",
          },
          "& .MuiDataGrid-cell": {
            borderBottom: "none",
          },
          "& .name-column--cell": {
            color: colors.greenAccent[300],
          },
          "& .MuiDataGrid-columnHeaders": {
            backgroundColor: colors.blueAccent[700],
            borderBottom: "none",
          },
          "& .MuiDataGrid-virtualScroller": {
            backgroundColor: colors.primary[400],
          },
          "& .MuiDataGrid-footerContainer": {
            borderTop: "none",
            backgroundColor: colors.blueAccent[700],
          },
          "& .MuiCheckbox-root": {
            color: `${colors.greenAccent[200]} !important`,
          },
          "& .MuiDataGrid-toolbarContainer .MuiButton-text": {
            color: `${colors.grey[100]} !important`,
          },
        }}
      >
        <DataGrid
          rows={sampleData}
          columns={columns}
          {...sampleData}
          onRowClick={(params) => setSelectedRow(params.row)}
          components={{ Toolbar: GridToolbar }}
        />
      </Box>
      {/*selectedRow && <RowDetails row={selectedRow} />*/}

    </Box>
  );
};

export default Invoices;