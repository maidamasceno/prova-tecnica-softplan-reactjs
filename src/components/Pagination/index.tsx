import React, { useMemo } from 'react';
import { FaAngleLeft, FaAngleRight } from 'react-icons/fa6';

import { Container, Content, PrevPage, NextPage, PageNumber } from './styles';

interface IPaginationProps {
  totalPages: number;
  currentPage: number;
  changePage: (page: number) => void;
}

const Pagination: React.FC<IPaginationProps> = ({
  totalPages,
  currentPage,
  changePage,
}: IPaginationProps) => {
  const pageNumbers = useMemo(
    () => Array.from(Array(totalPages).keys(), value => value + 1),
    [totalPages],
  );

  return (
    <Container>
      <Content>
        {totalPages > 1 && (
          <PrevPage
            onClick={() => {
              changePage(currentPage - 1);
            }}
            disabled={currentPage === 1}
          >
            <FaAngleLeft size={16} />
          </PrevPage>
        )}

        {pageNumbers.map(pageNumber => (
          <PageNumber
            key={pageNumber}
            $pageActive={currentPage === pageNumber}
            onClick={() => {
              changePage(pageNumber);
            }}
          >
            {pageNumber}
          </PageNumber>
        ))}

        {totalPages > 1 && (
          <NextPage
            onClick={() => {
              changePage(currentPage + 1);
            }}
            disabled={currentPage === totalPages}
          >
            <FaAngleRight size={16} />
          </NextPage>
        )}
      </Content>
    </Container>
  );
};

export default Pagination;
