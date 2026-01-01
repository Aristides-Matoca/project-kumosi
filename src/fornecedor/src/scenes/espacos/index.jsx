import React, { useState } from 'react';
import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/DeleteOutlined';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Close';
import { Box, useTheme } from "@mui/material";
import { tokens } from "../../theme";
import Header from "../../components/Header";
import axios from 'axios';

import {
  GridRowModes,
  DataGrid,
  GridToolbarContainer,
  GridActionsCellItem,
  GridRowEditStopReasons,
} from '@mui/x-data-grid';
import {
  randomCreatedDate,
  randomCompanyName,
  randomId,
  randomUnitPrice,
  randomArrayItem,
} from '@mui/x-data-grid-generator';

import PropTypes from 'prop-types';
import {  TextField, FormControl, InputLabel, Select, MenuItem, Checkbox, FormControlLabel, FormGroup, styled } from "@mui/material";
import { Formik, ErrorMessage } from "formik";
import * as yup from "yup";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useDropzone } from 'react-dropzone';

const StyledDropzone = styled('div')({
    border: '2px dashed #ccc',
    borderRadius: '4px',
    padding: '20px',
    textAlign: 'center',
    width: '50%',
    cursor: 'pointer',
    '&:hover': {
      borderColor: '#007BFF',
    },
  });

const tipos = ['Escritório Privado', 'Coworking', 'Sala de Reunião', 'Auditório'];

const randomTipo = () => {
  return randomArrayItem(tipos);
};
const initialRows = [
  {
    id: randomId(),
    name: randomCompanyName(),
    preco: randomUnitPrice(),
    joinDate: randomCreatedDate(),
    tipo: randomTipo(),
  },
  {
    id: randomId(),
    name: randomCompanyName(),
    preco: randomUnitPrice(),
    joinDate: randomCreatedDate(),
    tipo: randomTipo(),
  },
  {
    id: randomId(),
    name: randomCompanyName(),
    preco: randomUnitPrice(),
    joinDate: randomCreatedDate(),
    tipo: randomTipo(),
  },
  {
    id: randomId(),
    name: randomCompanyName(),
    preco: randomUnitPrice(),
    joinDate: randomCreatedDate(),
    tipo: randomTipo(),
  },
  {
    id: randomId(),
    name: randomCompanyName(),
    preco: randomUnitPrice(),
    joinDate: randomCreatedDate(),
    tipo: randomTipo(),
  },
];

const FullFeaturedCrudGrid = ({idF}) => {
  const [showAddRecord, setShowAddRecord] = useState(false);
  const [rows, setRows] = useState(initialRows);
  const [rowModesModel, setRowModesModel] = useState({});

  const handleRowEditStop = (params, event) => {
    if (params.reason === GridRowEditStopReasons.rowFocusOut) {
      event.defaultMuiPrevented = true;
    }
  };

  const handleEditClick = (id) => () => {
    setRowModesModel({ ...rowModesModel, [id]: { mode: GridRowModes.Edit } });
  };

  const handleAddRecordClick = () => {
    setShowAddRecord(true);
  };

  const handleCancelAddRecord = () => {
    setShowAddRecord(false);
  };

  const handleSaveClick = (id) => () => {
    setRowModesModel({ ...rowModesModel, [id]: { mode: GridRowModes.View } });
  };

  const handleDeleteClick = (id) => () => {
    setRows(rows.filter((row) => row.id !== id));
  };

  const handleCancelClick = (id) => () => {
    setRowModesModel({
      ...rowModesModel,
      [id]: { mode: GridRowModes.View, ignoreModifications: true },
    });

    const editedRow = rows.find((row) => row.id === id);
    if (editedRow.isNew) {
      setRows(rows.filter((row) => row.id !== id));
    }
  };

  const processRowUpdate = (newRow) => {
    const updatedRow = { ...newRow, isNew: false };
    setRows(rows.map((row) => (row.id === newRow.id ? updatedRow : row)));
    return updatedRow;
  };

  const handleRowModesModelChange = (newRowModesModel) => {
    setRowModesModel(newRowModesModel);
  };

  function AddRecord () {

    const isNonMobile = useMediaQuery("(min-width:600px)");

    const handleFormSubmit = async (values) => {
      try {
          // Convert images to Base64 before sending to the server
          const base64Images = await Promise.all(values.images.map(async (image) => {
            const base64 = await convertImageToBase64(image);
            return {
              buffer: image,
              mimetype: image.type,
            };
          }));
        // Sending data to the server
        const response = await axios.post('http://localhost:3000/api/fornecedor/saveRecord', {
          ...values,
          idFornecedor: {idF},
          images: base64Images,
        });
        
        console.log(response.data.message);
        // Perform further actions if needed
      } catch (error) {
        console.error('Error saving record:', error);
        // Handle errors appropriately
      }
    };
  
    const phoneRegExp = /^((\+[1-9]{1,4}[ -]?)|(\([0-9]{2,3}\)[ -]?)|([0-9]{2,4})[ -]?)*?[0-9]{3,4}[ -]?[0-9]{3,4}$/;
  
    const checkoutSchema = yup.object().shape({
      images: yup.array().min(5, 'Upload at least 5 images').required('Images are required'),
      maxGuests: yup.number().required('Max guests is required'),
      latitude: yup.number().required('Latitude is required'),
      longitude: yup.number().required('Longitude is required'),
      address: yup.string().required('Address is required'),
      phone: yup.string().matches(phoneRegExp, 'Phone number is not valid').required('Phone is required'),
      email: yup.string().email('Invalid email').required('Email is required'),
      roomTitle: yup.string().required('Room title is required'),
      price: yup.number().required('Price is required'),
      quantity: yup.number().required('Quantity is required'),
      category: yup.string().required('Category is required'),
      amenities: yup.array().required('At least one amenity is required'),
      summary: yup.string().required('Summary is required'),
      roomDescription: yup.string().required('Room description is required'),
      // Add validation for other fields...
    });
  
    const initialValues = {
      roomTitle: '',
      price: '',
      quantity: '',
      maxGuests: '',
      latitude: '',
      longitude: '',
      address: '',
      phone: '',
      email: '',
      category: '',
      amenities: [],
      summary: '',
      roomDescription: '',
      images: [],  // Array to store uploaded image files
      // Add other form fields...
    };
  
    const onDrop = (acceptedFiles) => {
      setFieldValue('images', acceptedFiles);
    };
  
    const { getRootProps, isDragActive } = useDropzone({ onDrop });
  
  
    return (
      <Box m="20px">
        <Header title="Adicionar Espaço" />
  
        <Formik
          onSubmit={handleFormSubmit}
          initialValues={initialValues}
          validationSchema={checkoutSchema}
          
        >
          {({
            values,
            errors,
            touched,
            handleBlur,
            handleChange,
            handleSubmit,
          }) => (
            <form onSubmit={handleSubmit}>
              <Box
                display="grid"
                gap="30px"
                gridTemplateColumns="repeat(4, minmax(0, 1fr))"
                sx={{
                  "& > div": { gridColumn: isNonMobile ? undefined : "span 4" },
                }}
              >
                 <FormControl fullWidth variant="filled" sx={{ gridColumn: 'span 4' }}>
                <InputLabel htmlFor="images">Imagens</InputLabel>
                <StyledDropzone
                    {...getRootProps()}
                    style={{
                      borderColor: isDragActive ? '#007BFF' : '#ccc',
                    }}
                    >
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  id="images"
                  onChange={(event) => {
                    // Handle file upload for images
                    handleChange(event);
                  }}
                  onBlur={handleBlur}
                  style={{ display: 'none' }}
                />
                </StyledDropzone>
                <label htmlFor="images" style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                  <Button variant="contained" component="span">
                    Upload Imagens
                  </Button>
                </label>
                <ErrorMessage name="images" component="div" style={{ color: 'red', marginTop: '8px' }} />
              </FormControl>
                <TextField
                  fullWidth
                  variant="filled"
                  type="number"
                  label="Número de Convidados"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  value={values.maxGuests}
                  name="maxGuests"
                  error={!!touched.maxGuests && !!errors.maxGuests}
                  helperText={touched.maxGuests && errors.maxGuests}
                  sx={{ gridColumn: "span 2" }}
                />
                <TextField
                  fullWidth
                  variant="filled"
                  type="number"
                  label="Latitude"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  value={values.latitude}
                  name="latitude"
                  error={!!touched.latitude && !!errors.latitude}
                  helperText={touched.latitude && errors.latitude}
                  sx={{ gridColumn: "span 2" }}
                />
                <TextField
                  fullWidth
                  variant="filled"
                  type="number"
                  label="Longitude"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  value={values.longitude}
                  name="longitude"
                  error={!!touched.longitude && !!errors.longitude}
                  helperText={touched.longitude && errors.longitude}
                  sx={{ gridColumn: "span 2" }}
                />
                <TextField
                  fullWidth
                  variant="filled"
                  type="text"
                  label="Endereço"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  value={values.address}
                  name="address"
                  error={!!touched.address && !!errors.address}
                  helperText={touched.address && errors.address}
                  sx={{ gridColumn: "span 4" }}
                />
                <TextField
                  fullWidth
                  variant="filled"
                  type="text"
                  label="Telefone"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  value={values.phone}
                  name="phone"
                  error={!!touched.phone && !!errors.phone}
                  helperText={touched.phone && errors.phone}
                  sx={{ gridColumn: "span 2" }}
                />
                <TextField
                  fullWidth
                  variant="filled"
                  type="text"
                  label="Email"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  value={values.email}
                  name="email"
                  error={!!touched.email && !!errors.email}
                  helperText={touched.email && errors.email}
                  sx={{ gridColumn: "span 2" }}
                />
                <TextField
                  fullWidth
                  variant="filled"
                  type="text"
                  label="Título do Espaço"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  value={values.roomTitle}
                  name="roomTitle"
                  error={!!touched.roomTitle && !!errors.roomTitle}
                  helperText={touched.roomTitle && errors.roomTitle}
                  sx={{ gridColumn: "span 4" }}
                />
                <TextField
                  fullWidth
                  variant="filled"
                  type="number"
                  label="Preço"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  value={values.price}
                  name="price"
                  error={!!touched.price && !!errors.price}
                  helperText={touched.price && errors.price}
                  sx={{ gridColumn: "span 2" }}
                />
                <TextField
                  fullWidth
                  variant="filled"
                  type="number"
                  label="Quantidade"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  value={values.quantity}
                  name="quantity"
                  error={!!touched.quantity && !!errors.quantity}
                  helperText={touched.quantity && errors.quantity}
                  sx={{ gridColumn: "span 2" }}
                />
                {/* Add other form fields... */}
                <FormControl fullWidth variant="filled">
                  <InputLabel>Categoria</InputLabel>
                  <Select
                    value={values.category}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    name="Categoria"
                    error={!!touched.category && !!errors.category}
                  >
                    <MenuItem value="category1">Sala de Eventos</MenuItem>
                    <MenuItem value="category2">Coworking</MenuItem>
                    <MenuItem value="category3">Sala de Reuniões</MenuItem>
                    <MenuItem value="category4">Escritório Privado</MenuItem>
  
                    {/* Add more categories... */}
                  </Select>
                </FormControl>
                <InputLabel>Beneficios</InputLabel>
                <FormGroup>
                  {['Wifi Grátis', 'Estacionamento', 'Sala de Convívio', 'Espaço para fumantes', 'Ginâsio', ' Máquina de Chá/Café'].map((amenity) => (
                    <FormControlLabel
                      key={amenity}
                      control={
                        <Checkbox
                          checked={values.amenities.includes(amenity)}
                          onChange={handleChange}
                          value={amenity}
                          name="amenities"
                          onBlur={handleBlur}
                        />
                      }
                      label={amenity}
                    />
                  ))}
                </FormGroup>
                <TextField
                  fullWidth
                  variant="filled"
                  type="text"
                  label="Resumo"
                  multiline
                  rows={4}
                  onBlur={handleBlur}
                  onChange={handleChange}
                  value={values.summary}
                  name="summary"
                  error={!!touched.summary && !!errors.summary}
                  helperText={touched.summary && errors.summary}
                  sx={{ gridColumn: "span 4" }}
                />
                <TextField
                  fullWidth
                  variant="filled"
                  type="text"
                  label="Descrição"
                  multiline
                  rows={4}
                  onBlur={handleBlur}
                  onChange={handleChange}
                  value={values.roomDescription}
                  name="roomDescription"
                  error={!!touched.roomDescription && !!errors.roomDescription}
                  helperText={touched.roomDescription && errors.roomDescription}
                  sx={{ gridColumn: "span 4" }}
                />
              </Box>
              <Box display="flex" justifyContent="end" mt="20px">
                <Button type="submit" color="secondary" variant="contained" onClick={handleFormSubmit}>
                  Salvar
                </Button>
                <Button type="button" color="primary" variant="contained" onClick={handleCancelAddRecord}>
                  Voltar
                </Button>
              </Box>
            </form>
          )}
        </Formik>
      </Box>
    );
  }

  function EditRecord () {

    const isNonMobile = useMediaQuery("(min-width:600px)");
  
    const handleFormSubmit = (values) => {
      console.log(values);
      // Perform further actions like saving to backend, etc.
      // onSave(values);
    };
  
    const phoneRegExp = /^((\+[1-9]{1,4}[ -]?)|(\([0-9]{2,3}\)[ -]?)|([0-9]{2,4})[ -]?)*?[0-9]{3,4}[ -]?[0-9]{3,4}$/;
  
    const checkoutSchema = yup.object().shape({
      images: yup.array().min(5, 'Upload at least 5 images').required('Images are required'),
      maxGuests: yup.number().required('Max guests is required'),
      latitude: yup.number().required('Latitude is required'),
      longitude: yup.number().required('Longitude is required'),
      address: yup.string().required('Address is required'),
      phone: yup.string().matches(phoneRegExp, 'Phone number is not valid').required('Phone is required'),
      email: yup.string().email('Invalid email').required('Email is required'),
      roomTitle: yup.string().required('Room title is required'),
      price: yup.number().required('Price is required'),
      quantity: yup.number().required('Quantity is required'),
      category: yup.string().required('Category is required'),
      amenities: yup.array().required('At least one amenity is required'),
      summary: yup.string().required('Summary is required'),
      roomDescription: yup.string().required('Room description is required'),
      // Add validation for other fields...
    });
  
    const initialValues = {
      roomTitle: '',
      price: '',
      quantity: '',
      maxGuests: '',
      latitude: '',
      longitude: '',
      address: '',
      phone: '',
      email: '',
      category: '',
      amenities: [],
      summary: '',
      roomDescription: '',
      images: [],  // Array to store uploaded image files
      // Add other form fields...
    };
  
    const onDrop = (acceptedFiles) => {
      setFieldValue('images', acceptedFiles);
    };
  
    const { getRootProps, isDragActive } = useDropzone({ onDrop });
  
  
    return (
      <Box m="20px">
        <Header title="Editar Espaço" />
  
        <Formik
          onSubmit={handleFormSubmit}
          initialValues={initialValues}
          validationSchema={checkoutSchema}
        >
          {({
            values,
            errors,
            touched,
            handleBlur,
            handleChange,
            handleSubmit,
          }) => (
            <form onSubmit={handleSubmit}>
              <Box
                display="grid"
                gap="30px"
                gridTemplateColumns="repeat(4, minmax(0, 1fr))"
                sx={{
                  "& > div": { gridColumn: isNonMobile ? undefined : "span 4" },
                }}
              >
                 <FormControl fullWidth variant="filled" sx={{ gridColumn: 'span 4' }}>
                <InputLabel htmlFor="images">Imagens</InputLabel>
                <StyledDropzone
                    {...getRootProps()}
                    style={{
                      borderColor: isDragActive ? '#007BFF' : '#ccc',
                    }}
                    >
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  id="images"
                  onChange={(event) => {
                    // Handle file upload for images
                    handleChange(event);
                  }}
                  onBlur={handleBlur}
                  style={{ display: 'none' }}
                />
                </StyledDropzone>
                <label htmlFor="images" style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                  <Button variant="contained" component="span">
                    Upload Imagens
                  </Button>
                </label>
                <ErrorMessage name="images" component="div" style={{ color: 'red', marginTop: '8px' }} />
              </FormControl>
                <TextField
                  fullWidth
                  variant="filled"
                  type="number"
                  label="Número de Convidados"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  value={values.maxGuests}
                  name="maxGuests"
                  error={!!touched.maxGuests && !!errors.maxGuests}
                  helperText={touched.maxGuests && errors.maxGuests}
                  sx={{ gridColumn: "span 2" }}
                />
                <TextField
                  fullWidth
                  variant="filled"
                  type="number"
                  label="Latitude"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  value={values.latitude}
                  name="latitude"
                  error={!!touched.latitude && !!errors.latitude}
                  helperText={touched.latitude && errors.latitude}
                  sx={{ gridColumn: "span 2" }}
                />
                <TextField
                  fullWidth
                  variant="filled"
                  type="number"
                  label="Longitude"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  value={values.longitude}
                  name="longitude"
                  error={!!touched.longitude && !!errors.longitude}
                  helperText={touched.longitude && errors.longitude}
                  sx={{ gridColumn: "span 2" }}
                />
                <TextField
                  fullWidth
                  variant="filled"
                  type="text"
                  label="Endereço"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  value={values.address}
                  name="address"
                  error={!!touched.address && !!errors.address}
                  helperText={touched.address && errors.address}
                  sx={{ gridColumn: "span 4" }}
                />
                <TextField
                  fullWidth
                  variant="filled"
                  type="text"
                  label="Telefone"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  value={values.phone}
                  name="phone"
                  error={!!touched.phone && !!errors.phone}
                  helperText={touched.phone && errors.phone}
                  sx={{ gridColumn: "span 2" }}
                />
                <TextField
                  fullWidth
                  variant="filled"
                  type="text"
                  label="Email"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  value={values.email}
                  name="email"
                  error={!!touched.email && !!errors.email}
                  helperText={touched.email && errors.email}
                  sx={{ gridColumn: "span 2" }}
                />
                <TextField
                  fullWidth
                  variant="filled"
                  type="text"
                  label="Título do Espaço"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  value={values.roomTitle}
                  name="roomTitle"
                  error={!!touched.roomTitle && !!errors.roomTitle}
                  helperText={touched.roomTitle && errors.roomTitle}
                  sx={{ gridColumn: "span 4" }}
                />
                <TextField
                  fullWidth
                  variant="filled"
                  type="number"
                  label="Preço"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  value={values.price}
                  name="price"
                  error={!!touched.price && !!errors.price}
                  helperText={touched.price && errors.price}
                  sx={{ gridColumn: "span 2" }}
                />
                <TextField
                  fullWidth
                  variant="filled"
                  type="number"
                  label="Quantidade"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  value={values.quantity}
                  name="quantity"
                  error={!!touched.quantity && !!errors.quantity}
                  helperText={touched.quantity && errors.quantity}
                  sx={{ gridColumn: "span 2" }}
                />
                {/* Add other form fields... */}
                <FormControl fullWidth variant="filled">
                  <InputLabel>Categoria</InputLabel>
                  <Select
                    value={values.category}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    name="Categoria"
                    error={!!touched.category && !!errors.category}
                  >
                    <MenuItem value="category1">Sala de Eventos</MenuItem>
                    <MenuItem value="category2">Coworking</MenuItem>
                    <MenuItem value="category3">Sala de Reuniões</MenuItem>
                    <MenuItem value="category4">Escritório Privado</MenuItem>
  
                    {/* Add more categories... */}
                  </Select>
                </FormControl>
                <InputLabel>Beneficios</InputLabel>
                <FormGroup>
                  {['Wifi Grátis', 'Estacionamento', 'Sala de Convívio', 'Espaço para fumantes', 'Ginâsio', ' Máquina de Chá/Café'].map((amenity) => (
                    <FormControlLabel
                      key={amenity}
                      control={
                        <Checkbox
                          checked={values.amenities.includes(amenity)}
                          onChange={handleChange}
                          value={amenity}
                          name="amenities"
                          onBlur={handleBlur}
                        />
                      }
                      label={amenity}
                    />
                  ))}
                </FormGroup>
                <TextField
                  fullWidth
                  variant="filled"
                  type="text"
                  label="Resumo"
                  multiline
                  rows={4}
                  onBlur={handleBlur}
                  onChange={handleChange}
                  value={values.summary}
                  name="summary"
                  error={!!touched.summary && !!errors.summary}
                  helperText={touched.summary && errors.summary}
                  sx={{ gridColumn: "span 4" }}
                />
                <TextField
                  fullWidth
                  variant="filled"
                  type="text"
                  label="Descrição"
                  multiline
                  rows={4}
                  onBlur={handleBlur}
                  onChange={handleChange}
                  value={values.roomDescription}
                  name="roomDescription"
                  error={!!touched.roomDescription && !!errors.roomDescription}
                  helperText={touched.roomDescription && errors.roomDescription}
                  sx={{ gridColumn: "span 4" }}
                />
              </Box>
              <Box display="flex" justifyContent="end" mt="20px">
                <Button type="submit" color="secondary" variant="contained">
                  Salvar
                </Button>
                <Button type="button" color="primary" variant="contained" onClick={handleCancelAddRecord}>
                  Voltar
                </Button>
              </Box>
            </form>
          )}
        </Formik>
      </Box>
    );
  }

  function EditToolbar() {
    //const { setRows, setRowModesModel } = props;

    const handleClick = () => {
      setShowAddRecord(true);
    };

    return (
      <GridToolbarContainer>
        <Button color="primary" startIcon={<AddIcon />} onClick={handleClick}>
          Adicionar
        </Button>
      </GridToolbarContainer>
    );
  }
  
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  const columns = [
    { field: 'name', headerName: 'Nome', width: 180, editable: true },
    {
      field: 'preco',
      headerName: 'Preco',
      type: 'number',
      width: 80,
      align: 'left',
      headerAlign: 'left',
      editable: true,
    },
    {
      field: 'tipo',
      headerName: 'Tipo',
      width: 220,
      editable: true,
      type: 'singleSelect',
      valueOptions: ['Escritório Privado', 'Coworking', 'Sala de Reunião', 'Auditório'],
    },
    {
      field: 'actions',
      type: 'actions',
      headerName: 'Acções',
      width: 100,
      cellClassName: 'actions',
      getActions: ({ id }) => {
        const isInEditMode = rowModesModel[id]?.mode === GridRowModes.Edit;

        if (isInEditMode) {
          return [
            <GridActionsCellItem
              icon={<SaveIcon />}
              label="Save"
              sx={{
                color: 'primary.main',
              }}
              onClick={handleSaveClick(id)}
            />,
            <GridActionsCellItem
              icon={<CancelIcon />}
              label="Cancel"
              className="textPrimary"
              onClick={handleCancelClick(id)}
              color="inherit"
            />,
          ];
        }

        return [
          <GridActionsCellItem
            icon={<EditIcon />}
            label="Edit"
            className="textPrimary"
            onClick={handleEditClick(id)}
            color="inherit"
          />,
          <GridActionsCellItem
            icon={<DeleteIcon />}
            label="Delete"
            onClick={handleDeleteClick(id)}
            color="inherit"
          />,
        ];
      },
    },
  ];

  return (
    <Box m="20px">
      <Header title="Gestão de Espaços" subtitle="Lista de espaços disponíveis para uso e gestão" />
      <Box
        m="40px 0 0 0"
        height="85vh"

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
        {showAddRecord ? (
          <AddRecord />
        ) : (
          <DataGrid
            rows={rows}
            columns={columns}
            editMode="row"
            rowModesModel={rowModesModel}
            onRowModesModelChange={handleRowModesModelChange}
            onRowEditStop={handleRowEditStop}
            processRowUpdate={processRowUpdate}
            slots={{
              toolbar: EditToolbar,
            }}
            slotProps={{
              toolbar: { setRows, setRowModesModel, onAddRecordClick: handleAddRecordClick },
            }}
          />
        )}
      </Box>
      {/*selectedRow && <RowDetails row={selectedRow} />*/}

    </Box>
  );
};

export default FullFeaturedCrudGrid;

const convertImageToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(',')[1]);
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
};

