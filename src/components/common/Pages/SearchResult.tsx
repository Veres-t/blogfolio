import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { PostCard, IPost } from '../../PostCard';
import { fetchPosts, fetchPostsFull } from '../../../api/api';
import FormTemplate from './FormTemplate';

const SearchResultsPage: React.FC = () => {
  const [allPosts, setAllPosts] = useState<IPost[]>([]);
  const [page, setPage] = useState(1);
  const postsPerPage = 6;

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const fetchedPosts = await fetchPosts();
        setAllPosts(fetchedPosts);
      } catch (err) {
        console.error('Failed to load posts:', err);
      }
    };
    loadPosts();
  }, []);

  const totalPages = Math.ceil(allPosts.length / postsPerPage);
  const lastPostIndex = page * postsPerPage;
  const firstPostIndex = lastPostIndex - postsPerPage;
  const postsToDisplay = allPosts.slice(firstPostIndex, lastPostIndex);

  const handlePageChange = (pageNumber: number) => setPage(pageNumber);

  return (
    <FormTemplate
      title="Search results 'space'"
      currentPage={page}
      totalPages={totalPages}
      onPageChange={handlePageChange}
    >
      <PostsContainer>
        {postsToDisplay.map((post) => (
          <PostWrapper key={post.id}>
            <PostCard post={post} variant="compact-reverse" />
          </PostWrapper>
        ))}
      </PostsContainer>
    </FormTemplate>
  );
};

export default SearchResultsPage;

// --- Styled Components ---
const PostsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  width: 100%;
  margin: 0;
`;

const PostWrapper = styled.div`
  padding: 0;

  &:last-child {
    margin-bottom: 20px;
  }
`;
