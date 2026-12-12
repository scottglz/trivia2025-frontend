import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { AppView } from './appview';
import { setAuthenticationFailureHandler} from './ajax';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { BrowserRouter } from 'react-router';
import { updateCacheQuestion } from './datahooks';
import { apiUrl } from './apiurl';


document.addEventListener('DOMContentLoaded', function () {
  const queryClient = new QueryClient();

  setAuthenticationFailureHandler(function() {
     queryClient.setQueryData(['whoami'], false);
   // TODO  page.redirect('/');
  });
  const rootElement = document.getElementById('root');
  if (!rootElement) {
     throw new Error('Could not find #root element');
  }
  createRoot(rootElement).render(
     <StrictMode>
        <QueryClientProvider client={queryClient}>
           <BrowserRouter>
              <AppView/>
           </BrowserRouter>
           <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>   
     </StrictMode>
  );

  const sse = new EventSource(apiUrl('/api/sse'), { withCredentials: true });
  sse.addEventListener('message', ({ data }) => {
     const question = JSON.parse(data);
     updateCacheQuestion(queryClient, question);
  });
});
