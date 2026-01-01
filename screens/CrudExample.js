import React, { useState, useEffect } from "react"; 
import { View, Text, Button } from "react-native"; 

// Importation d'axios : une bibliothèque pour faire des requêtes HTTP
import axios from "axios"; 

 

export default function CrudExample() { 

  // Initialisation du state pour stocker les utilisateurs
  const [users, setUsers] = useState([]); 

  // URL de l'API REST
  const URL = "https://jsonplaceholder.typicode.com/users"; 

 

  // ----------- GET : récupérer les données ----------- 
  // Fonction pour charger les utilisateurs : on utilise axios.get
  const getUsers = () => { 
    axios.get(URL) 
      .then(res => setUsers(res.data)) 
      .catch(err => console.log(err)); 
  }; 

 

  // ----------- POST : ajouter un utilisateur ----------- 
  // Fonction pour ajouter un utilisateur : on utilise axios.post
  const addUser = () => { 
    const newUser = { name: "Nouveau User", email: "user@mail.com" }; 
    axios.post(URL, newUser) 
      .then(res => console.log("Utilisateur ajouté :", res.data)) 
      .catch(err => console.log(err)); 
  }; 

 

  // ----------- PUT : modifier un utilisateur ----------- 
  // Fonction pour modifier un utilisateur : on utilise axios.put
  const updateUser = () => { 
    const updatedUser = { name: "User Modifié" }; 
    axios.put(`${URL}/1`, updatedUser) // modifie l'utilisateur avec id=1 
      .then(res => console.log("Utilisateur modifié :", res.data)) 
      .catch(err => console.log(err)); 


  }; 

 

  // ----------- DELETE : supprimer un utilisateur ----------- 
  // Fonction pour supprimer un utilisateur : on utilise axios.delete
  const deleteUser = () => { 
    axios.delete(`${URL}/1`) // supprime l'utilisateur avec id=1 
      .then(res => console.log("Utilisateur supprimé")) 
      .catch(err => console.log(err)); 
  }; 

 

  useEffect(() => { 
    getUsers(); // charge les utilisateurs au démarrage 
  }, []); 

 

  return ( 
    // Affichage de la liste des utilisateurs et des boutons pour les opérations CRUD
    <View style={{ padding: 20 }}> 
      <Text>Liste des utilisateurs :</Text> 
      {users.map(user => ( 
        <Text key={user.id}>{user.name}</Text> 
      ))} 

 
      {/* Boutons pour les opérations CRUD */}
      <Button title="Ajouter" onPress={addUser} /> 
      <Button title="Modifier" onPress={updateUser} /> 
      <Button title="Supprimer" onPress={deleteUser} /> 
    </View> 
  ); 
} 