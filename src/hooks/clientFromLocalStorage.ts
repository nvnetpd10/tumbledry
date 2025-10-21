import { useEffect, useState } from 'react';
import { parseJwt } from "@saleor/auth/utils";

export default function getClientFromToken() {
    const [clientId, setClientId] = useState<string | null>(null);
    useEffect(() => {
      const token = localStorage.getItem("auth");
      
      const parsedToken = parseJwt(token);
      const tokenClientId = parsedToken?.client_id || null;
      
      setClientId(tokenClientId);
    }, []);   
    const formattedString = clientId ? `Client:${clientId}` : '';
    const encodedClientId = formattedString ? btoa(formattedString) : '';
    return {clientId, encodedClientId };
  }