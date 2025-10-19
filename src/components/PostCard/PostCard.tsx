import React, { FC, useState } from 'react';
import styled, { css } from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faThumbsUp, faThumbsDown, faBookmark } from '@fortawesome/free-regular-svg-icons';

export interface IPost {
  id: number;
  image: string;
  text: string;
  date: string;
  lesson_num: number;
  title: string;
  author: number;
  description: string;
}

interface PostCardProps {
  post: IPost;
  variant?: 'horizontal' | 'vertical' | 'compact' | 'compact-reverse';
  footer?: boolean;
}

const fallbackImageUrl = 'default.png';

export const PostCard: FC<PostCardProps> = ({
  post,
  variant = 'horizontal',
  footer = true,
}) => {
  const [hasError, setHasError] = useState(false);
  const handleImageError = () => setHasError(true);

  return (
    <Wrapper>
      <CardContainer $variant={variant}>
        {post.image && (
          <ImageWrapper $variant={variant}>
            <img
              src={hasError ? fallbackImageUrl : post.image}
              alt={post.title}
              onError={handleImageError}
            />
          </ImageWrapper>
        )}
        <Content $variant={variant}>
          <DateText>{post.date}</DateText>
          <Title $variant={variant}>{post.title}</Title>
          {variant === 'horizontal' && <Text>{post.text}</Text>}
        </Content>
      </CardContainer>

      {footer && (
        <>
          <Footer>
            <ActionsLeft>
              <LikesWrapper>
                <FontAwesomeIcon icon={faThumbsUp} />
                <LikesCount>26</LikesCount>
              </LikesWrapper>
              <MirroredIcon icon={faThumbsDown} />
            </ActionsLeft>
            <ActionsRight>
              <IconBtn>
                <FontAwesomeIcon icon={faBookmark} />
              </IconBtn>
              <IconBtn>⋯</IconBtn>
            </ActionsRight>
          </Footer>
          <Divider />
        </>
      )}
    </Wrapper>
  );
};

export default PostCard;

// ---------- styled components ----------

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  overflow: hidden;
  height: 100%;
  width: 100%;
  margin: 0 auto;
  border-radius: 10px;
  background: ${({ theme }) => theme.inputBackground};
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
  }
`;

export const CardContainer = styled.div<{ $variant: string }>`
  display: flex;
  padding: 8px;
  align-items: flex-start;
  flex: 1;

  ${({ $variant }) =>
    $variant === 'horizontal' &&
    `
      flex-direction: row-reverse;
      justify-content: space-between;
      align-items: center;
    `}

  ${({ $variant }) =>
    $variant === 'vertical' &&
    `
      flex-direction: column;
    `}
  
  ${({ $variant }) =>
    $variant === 'compact' &&
    `
      flex-direction: row-reverse;
      justify-content: flex-start;
      padding: 8px 12px;
    `}
      
  ${({ $variant }) =>
    $variant === 'compact-reverse' &&
    `
      flex-direction: row;
      justify-content: flex-start;
    `}
`;

const ImageWrapper = styled.div<{ $variant: string }>`
  img {
    border-radius: 8px;
    object-fit: cover;
    width: 100%;
    height: 100%;
  }

  ${({ $variant }) =>
    $variant === 'horizontal' &&
    css`
      width: 230px;
      height: 230px;
      margin-left: 12px;

      @media (max-width: 1200px) {
        width: 100%;
        height: 180px;
      }

      @media (max-width: 768px) {
        height: 140px;
      }
    `}

  ${({ $variant }) =>
    $variant === 'vertical' &&
    css`
      width: 100%;
      height: 220px;
      margin-bottom: 12px;

      @media (max-width: 1200px) {
        height: 180px;
      }

      @media (max-width: 768px) {
        height: 140px;
      }
    `}

  ${({ $variant }) =>
    ($variant === 'compact' || $variant === 'compact-reverse') &&
    css`
      width: 80px;
      height: 80px;
      margin: 0 12px;
      border-radius: 6px;

      @media (max-width: 480px) {
        width: 60px;
        height: 60px;
      }
    `}
`;

const Content = styled.div<{ $variant: string }>`
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 6px 10px;
`;

const DateText = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.text};
  margin-bottom: 6px;
`;

const Title = styled.h3<{ $variant: string }>`
  font-size: 20px;
  line-height: 150%;
  margin: 0 0 8px 0;
  font-weight: 800;
  color: ${({ theme }) => theme.text};
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.primary};
  }

  ${({ $variant }) =>
    $variant === 'vertical' &&
    css`
      font-size: 17px;
    `}
`;

const Text = styled.p`
  font-size: 15px;
  line-height: 1.6;
  color: ${({ theme }) => theme.text};
  margin-bottom: 10px;
  text-align: justify;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid ${({ theme }) => theme.cardBorder};
  margin: 12px 0;
`;

const Footer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 16px;
`;

export const ActionsLeft = styled.div`
  display: flex;
  gap: 12px;
`;

export const ActionsRight = styled.div`
  display: flex;
  gap: 10px;
`;

export const MirroredIcon = styled(FontAwesomeIcon)`
  transform: scaleX(-1);
  color: ${({ theme }) => theme.text};
`;

export const IconBtn = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.text};
  border-radius: 50%;
  width: 32px;
  height: 32px;
  transition: background 0.2s ease, color 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.inputBackground};
    color: ${({ theme }) => theme.primary};
  }
`;

const LikesWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

const LikesCount = styled.span`
  font-size: 14px;
  color: ${({ theme }) => theme.text};
  font-weight: 600;
`;
