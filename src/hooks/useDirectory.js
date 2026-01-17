import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

const BASE_URL = import.meta.env.VITE_BACKEND_BASE_URL;

export const useDirectory = () => {
  const { dirId } = useParams();
  const [directoriesList, setDirectoriesList] = useState([]);
  const [filesList, setFilesList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const getDirectoryItems = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/directory/${dirId || ''}`, {
        credentials: 'include',
      });
      const data = await response.json();
      setDirectoriesList(data.directories || []);
      setFilesList(data.files || []);
      setErrorMessage('');
    } catch (error) {
      console.error('Error fetching directory:', error);
      setErrorMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getDirectoryItems();
  }, [dirId]);

  const combinedItems = [
    ...directoriesList.map((d) => ({ ...d, isDirectory: true })),
    ...filesList.map((f) => ({ ...f, isDirectory: false })),
  ];

  return {
    directoriesList,
    filesList,
    combinedItems,
    loading,
    errorMessage,
    setErrorMessage,
    getDirectoryItems,
    setFilesList,
  };
};