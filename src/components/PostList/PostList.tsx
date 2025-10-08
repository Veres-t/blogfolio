import React, { useState, useEffect } from 'react';
import styled, { css } from 'styled-components';
import { PostCard, IPost } from '../../components/PostCard';
import { fetchPosts } from '../../api/api';
import useWindowWidth from '../../Hooks/useScreenWidth';

interface PostListProps {
  layout?: 'default' | 'two-vertical';
}

type CardVariant = 'vertical' | 'compact' | 'horizontal' | 'compact-reverse' | undefined;

const PostList: React.FC<PostListProps> = ({ layout = 'default' }) => {
  const [posts, setPosts] = useState<IPost[]>([]);
  const [visiblePosts, setVisiblePosts] = useState<IPost[]>([]);
  const [variant, setVariant] = useState<CardVariant>();
  const screenWidth = useWindowWidth();
  const isWideLayout = screenWidth >= 950;

  // --- Загрузка постов ---
  useEffect(() => {
    const loadPosts = async () => {
      try {
        const data = await fetchPosts();
        setPosts(data);
      } catch (err) {
        console.error('Ошибка при загрузке постов:', err);
      }
    };

    loadPosts();
  }, []);

  // --- Логика адаптивного отображения ---
  useEffect(() => {
    if (!posts.length || isWideLayout) {
      setVisiblePosts([]);
      setVariant(undefined);
      return;
    }

    if (screenWidth < 768) {
      setVisiblePosts(posts.slice(0, 6));
      setVariant('compact');
    } else {
      setVisiblePosts(posts.slice(0, 12));
      setVariant('vertical');
    }
  }, [posts, screenWidth, isWideLayout]);

  // --- Рендеринг ---
  if (isWideLayout) {
    const mainPost = posts[0];
    const sidePosts = posts.slice(1, 5);
    const miniPosts = posts.slice(5, 11);

    return (
      <GridWrapper $layout={layout}>
        {layout === 'default' && (
          <>
            {mainPost && (
              <Cell $area="main">
                <PostCard post={mainPost} variant="horizontal" />
              </Cell>
            )}
            {sidePosts.map((post, i) => (
              <Cell key={post.id} $area={`side${i + 1}`}>
                <PostCard post={post} variant="vertical" />
              </Cell>
            ))}
            {miniPosts.map((post, i) => (
              <Cell key={post.id} $area={`mini${i + 1}`}>
                <PostCard post={post} variant="compact" />
              </Cell>
            ))}
          </>
        )}

        {layout === 'two-vertical' && (
          <>
            {posts.slice(0, 6).map((post, i) => (
              <Cell key={post.id} $area={`side${i + 1}`}>
                <PostCard post={post} variant="vertical" />
              </Cell>
            ))}
            {posts.slice(6, 12).map((post, i) => (
              <Cell key={post.id} $area={`mini${i + 1}`}>
                <PostCard post={post} variant="compact" />
              </Cell>
            ))}
          </>
        )}
      </GridWrapper>
    );
  }

  // --- Мобильный вариант ---
  return (
    <SimpleGrid>
      {visiblePosts.map((post) => (
        <PostCard key={post.id} post={post} variant={variant} />
      ))}
    </SimpleGrid>
  );
};

export default PostList;

// ---------- styled components ----------

const GridWrapper = styled.div<{ $layout: 'default' | 'two-vertical' }>`
  display: grid;
  gap: 14px;
  background: #fafafa;
  margin-bottom: 24px;
  padding: 14px;
  border-radius: 12px;

  ${({ $layout }) =>
    $layout === 'default'
      ? css`
          grid-template-columns: 1fr 1fr 1fr;
          grid-template-areas:
            'main main mini1'
            'main main mini2'
            'side1 side2 mini3'
            'side1 side2 mini4'
            'side3 side4 mini5'
            'side3 side4 mini6';
        `
      : css`
          grid-template-columns: 1fr 1fr 1fr;
          grid-template-areas:
            'side1 side2 mini1'
            'side1 side2 mini2'
            'side3 side4 mini3'
            'side3 side4 mini4'
            'side5 side6 mini5'
            'side5 side6 mini6';
        `}
`;

const Cell = styled.div<{ $area: string }>`
  grid-area: ${({ $area }) => $area};
`;

const SimpleGrid = styled.div`
  display: grid;
  gap: 12px;
  grid-template-columns: 1fr 1fr;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;
