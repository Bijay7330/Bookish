// create cotext template for auth

import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { createContext } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export const authContext = createContext();

export const AuthProvider = ({ children }) => {
  const [authUser, setAuthUser] = useState(localStorage.getItem("accessToken"));

  const [dark, setDark] = useState(
    localStorage.getItem("dark") === "true"
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem("dark", dark);
  }, [dark])


  //Login
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: '',
    password: ''
  })

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const onSubmit = async (e) => {
    e.preventDefault();
    console.log(form)
    try {
      console.log(form);
      const res = await axios.post('http://localhost:8005/user/Login', form);
      console.log(res.data);
      toast.success("Login Successfully!");
      localStorage.setItem("accessToken", res.data.accessToken);
      setAuthUser(res.data.accessToken);
      navigate('/Home', { replace: true });
      // window.location.reload()

      // setForm({ username: "", email: "", password: "" });

    } catch (error) {
      console.log(error.message);
      toast.error("Something went wrong!");
    }
  }

  //Logout

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    setAuthUser(null);
    toast.success("Logout Successfully!");
    navigate("/Login");

    // window.location.reload();

  };

  //Add to cart

  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    const existing = cartItems.find((item) => item.id === product.id);
    if (existing) {
      return setCartItems(cartItems.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    }
    return setCartItems([...cartItems, { ...product, quantity: 1 }]);
  }

  const increaseQty = (id) => {
    setCartItems((prev) => prev.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    )
    );
  };

  const decreaseQty = (id) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };


  //pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(8);

  const lastIndex = currentPage * itemsPerPage;
  const firstIndex = lastIndex - itemsPerPage;

  const value = {
    authUser,
    setAuthUser,
    dark,
    setDark,
    lastIndex,
    firstIndex,
    currentPage,
    setCurrentPage,
    itemsPerPage,
    onSubmit,
    form,
    setForm,
    handleChange,
    handleLogout,
    addToCart,
    cartItems,
    increaseQty,
    decreaseQty,
    removeItem
  }

  return (
    <authContext.Provider value={value}>
      {children}
    </authContext.Provider>
  )
}

export const useAuth = () => useContext(authContext);