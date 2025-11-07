import { yupResolver } from '@hookform/resolvers/yup';
import { Button, Paper, TextField, Typography } from '@mui/material';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';

let renderCount = 0;

const schema = Yup.object().shape({
  name: Yup.string()
    .required('Name is Required')
    .matches(/^[A-Z][a-z]+ [A-Z][a-z]+$/, 'Enter your full name (e.g., John Doe)'),
  email: Yup.string()
    .email('Invalid email')
    .required('Email is Required')
    .matches(/^[a-z]+@[a-z]{3,5}\.[a-z]{3,4}$/, 'Enter a valid email'),
  age: Yup.number()
    .integer('Age must be an integer')
    .positive('Age must be positive')
    .required('Enter your age')
    .min(18, 'Age must be between 18 and 30')
    .max(30, 'Age must be between 18 and 30'),
  password: Yup.string().required('Password is Required'),
  cpassword: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Passwords must match')
    .required('Confirm Password is required'),
});

const Register = () => {
  renderCount++;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const handleData = data => {
    console.log(data);
  };

  return (
    <div>
      <center>
        <h1>Register Page</h1>
      </center>

      <Paper
        elevation={20}
        style={{
          width: '400px',
          margin: '20px auto',
          padding: '20px',
          display: 'grid',
          gap: '10px',
        }}
        component="form"
        onSubmit={handleSubmit(handleData)}
      >
        <Typography variant="h6" textAlign={'center'}>
          Create Account - {renderCount}
        </Typography>

        <TextField
          label="Name"
          {...register('name')}
          helperText={errors.name?.message}
          error={!!errors.name}
        />
        <TextField
          label="Email"
          {...register('email')}
          helperText={errors.email?.message}
          error={!!errors.email}
        />
        <TextField
          label="Age"
          type="number"
          {...register('age')}
          helperText={errors.age?.message}
          error={!!errors.age}
        />
        <TextField
          label="Password"
          type="password"
          {...register('password')}
          helperText={errors.password?.message}
          error={!!errors.password}
        />
        <TextField
          label="Confirm Password"
          type="password"
          {...register('cpassword')}
          helperText={errors.cpassword?.message}
          error={!!errors.cpassword}
        />

        <Button variant="contained" type="submit">
          Register
        </Button>
      </Paper>
    </div>
  );
};

export default Register;
