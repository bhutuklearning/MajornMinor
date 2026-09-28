import React from 'react';
import { useRouteError } from 'react-router-dom';
import SEO from './SEO';
import Container from '../ui/Container';
import Button from '../ui/Button';

/**
 * Custom Error Boundary page designed to preserve the calming aesthetic 
 * while providing error summaries and recovery options.
 */
export default function ErrorElement() {
  const error = useRouteError();
  const isNotFound = error?.status === 404;
  
  // Log locally for debugging
  console.error('Route error caught:', error);

  return (
    <>
      <SEO title="Page Not Found" description="The requested Pranava Music Therapy Lab page could not be found." robots="noindex, follow" />
      <div className="min-h-screen bg-bg flex items-center justify-center py-20 px-6 w-full">
      <Container className="max-w-lg text-center space-y-6 bg-surface border border-border p-8 sm:p-12 shadow-sm">
        <span className="font-sans text-xs tracking-widest uppercase text-secondary-accent font-semibold block">
          System Notice
        </span>
        
        <h1 className="font-serif text-2xl sm:text-3xl text-primary-text font-normal leading-tight">
          {isNotFound ? 'This page could not be found.' : 'An unexpected echo occurred.'}
        </h1>
        
        <p className="font-sans text-xs sm:text-sm text-secondary-text leading-relaxed">
          {isNotFound
            ? 'The page may have moved or the address may be incorrect. Please return to the homepage to continue exploring Pranava.'
            : 'We encountered an issue rendering this section. Please return home and try again.'}
        </p>

        <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
          <Button to="/" className="w-full sm:w-auto text-xxs uppercase tracking-wider">
            Return Home
          </Button>
          <Button
            onClick={() => window.location.reload()}
            variant="secondary"
            className="w-full sm:w-auto text-xxs uppercase tracking-wider border-primary-accent text-primary-accent hover:bg-primary-accent hover:text-surface"
          >
            Reload Page
          </Button>
        </div>
      </Container>
      </div>
    </>
  );
}
