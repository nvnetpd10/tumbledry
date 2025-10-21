import { useEffect, useState } from 'react';
import { parseJwt } from "@saleor/auth/utils";

export default function getClientFromToken() {
      const token = localStorage.getItem("auth");
      
      const parsedToken = parseJwt(token);
      const clientId = parsedToken?.client_id || null;
    const formattedString = clientId ? `Client:${clientId}` : '';
    const encodedClientId = formattedString ? btoa(formattedString) : '';
    return {clientId, encodedClientId };
  }