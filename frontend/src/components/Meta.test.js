import React from 'react';
import { render, screen } from '@testing-library/react';
import { Helmet } from 'react-helmet';
import '@testing-library/jest-dom';
import Meta from './Meta';

describe('Meta Component', () => {
  // Mock Helmet to test its content
  const helmetMock = [];
  
  beforeAll(() => {
    // Mock Helmet's side effect
    window.helmetMock = helmetMock;
    
    // Mock Helmet's side effect to capture the content
    jest.spyOn(Helmet, 'render').mockImplementation(({ children }) => {
      helmetMock.length = 0; // Clear previous mocks
      helmetMock.push(children);
      return null;
    });
  });
  
  afterAll(() => {
    // Clean up
    jest.restoreAllMocks();
  });
  
  it('renders default meta tags when no props are provided', () => {
    render(<Meta />);
    
    // Get the first child of Helmet (which is an array of elements)
    const helmetContent = helmetMock[0];
    
    // Find title and meta tags in the helmet content
    const titleElement = helmetContent.find(child => child.type === 'title');
    const metaElements = helmetContent.filter(child => child.type === 'meta');
    
    // Check default title
    expect(titleElement.props.children).toBe('Welcome to MovieTix');
    
    // Check default meta tags
    const descriptionMeta = metaElements.find(meta => meta.props.name === 'description');
    const keywordsMeta = metaElements.find(meta => meta.props.name === 'keywords');
    
    expect(descriptionMeta.props.content).toBe('Book your favorite movies online');
    expect(keywordsMeta.props.content).toBe('movies, book movies, online booking, cinema');
  });
  
  it('renders custom meta tags when props are provided', () => {
    const customProps = {
      title: 'Test Movie - MovieTix',
      description: 'This is a test movie description',
      keywords: 'test, movie, action, 2023'
    };
    
    render(<Meta {...customProps} />);
    
    // Get the first child of Helmet (which is an array of elements)
    const helmetContent = helmetMock[0];
    
    // Find title and meta tags in the helmet content
    const titleElement = helmetContent.find(child => child.type === 'title');
    const metaElements = helmetContent.filter(child => child.type === 'meta');
    
    // Check custom title
    expect(titleElement.props.children).toBe(customProps.title);
    
    // Check custom meta tags
    const descriptionMeta = metaElements.find(meta => meta.props.name === 'description');
    const keywordsMeta = metaElements.find(meta => meta.props.name === 'keywords');
    
    expect(descriptionMeta.props.content).toBe(customProps.description);
    expect(keywordsMeta.props.content).toBe(customProps.keywords);
  });
});
