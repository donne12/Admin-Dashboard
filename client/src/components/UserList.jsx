import React from 'react'
import {
  List,
  Datagrid,
  TextField,
  EmailField,
  DeleteButton,
} from 'react-admin'

const UserList = () => {
  return (
    <List>
      <Datagrid>
        <TextField source='id' />
        <TextField source='Nom' />
        <TextField source='Unité'/>
        <EmailField source='E-mail'/>
        <DeleteButton />
      </Datagrid>
    </List>
  )
};

export default UserList
