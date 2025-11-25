import React, { useState, useCallback } from 'react';
import { TextField, InputAdornment, IconButton, Box } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import { useDebounce, useKeyboardEvent, useClickOutside } from '../hooks/useEventHandlers';
import { logger } from '../utils/logger';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  initialValue?: string;
  debounceTime?: number;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  placeholder = 'Search...',
  initialValue = '',
  debounceTime = 300,
}) => {
  const [value, setValue] = useState(initialValue);
  const [isFocused, setIsFocused] = useState(false);

  // Debounced search handler
  const debouncedSearch = useDebounce(
    useCallback(
      (query: string) => {
        logger.debug('Performing search', { query });
        onSearch(query);
      },
      [onSearch]
    ),
    debounceTime
  );

  // Handle input change
  const handleChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = event.target.value;
      setValue(newValue);
      debouncedSearch(newValue);
    },
    [debouncedSearch]
  );

  // Handle clear button click
  const handleClear = useCallback(() => {
    setValue('');
    onSearch('');
  }, [onSearch]);

  // Handle keyboard shortcuts
  useKeyboardEvent('Escape', () => {
    if (isFocused) {
      handleClear();
    }
  });

  // Handle click outside
  const containerRef = useClickOutside<HTMLDivElement>(() => {
    setIsFocused(false);
  });

  return (
    <Box ref={containerRef} sx={{ width: '100%', maxWidth: 600 }}>
      <TextField
        fullWidth
        value={value}
        onChange={handleChange}
        onFocus={() => setIsFocused(true)}
        placeholder={placeholder}
        variant="outlined"
        size="small"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon color="action" />
            </InputAdornment>
          ),
          endAdornment: value && (
            <InputAdornment position="end">
              <IconButton
                size="small"
                onClick={handleClear}
                edge="end"
                aria-label="clear search"
              >
                <ClearIcon />
              </IconButton>
            </InputAdornment>
          ),
        }}
        sx={{
          '& .MuiOutlinedInput-root': {
            borderRadius: 2,
            backgroundColor: 'background.paper',
            '&:hover': {
              backgroundColor: 'action.hover',
            },
          },
        }}
      />
    </Box>
  );
}; 