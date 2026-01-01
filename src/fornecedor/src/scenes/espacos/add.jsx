import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Box, Button, TextField, FormControl, InputLabel, Select, MenuItem, Checkbox, FormControlLabel, FormGroup, styled } from "@mui/material";
import { Formik, ErrorMessage } from "formik";
import * as yup from "yup";
import useMediaQuery from "@mui/material/useMediaQuery";
import Header from "../../components/Header";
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

const AddRecord = ({ onCancel }) => {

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

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });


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
              <Button type="submit" color="secondary" variant="contained">
                Salvar
              </Button>
              <Button type="button" color="primary" variant="contained" onClick={onCancel}>
                Voltar
              </Button>
            </Box>
          </form>
        )}
      </Formik>
    </Box>
  );
};

export default AddRecord;
