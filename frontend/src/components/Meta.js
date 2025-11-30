import React from 'react';
import { Helmet } from 'react-helmet';

const Meta = ({ title = 'MovieTix', description = 'Book your movie tickets online', keywords = 'movies, tickets, booking' }) => (
  <Helmet>
    <title>{title}</title>
    <meta name="description" content={description} />
    <meta name="keywords" content={keywords} />
  </Helmet>
);

export default Meta;
