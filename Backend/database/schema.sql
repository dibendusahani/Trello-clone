CREATE TABLE boards (
    id CHAR(36) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    background VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE lists (
    id CHAR(36) PRIMARY KEY,
    board_id CHAR(36) NOT NULL,
    title VARCHAR(255) NOT NULL,
    position INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_lists_board
        FOREIGN KEY (board_id)
        REFERENCES boards(id)
        ON DELETE CASCADE
);
CREATE TABLE cards (
    id CHAR(36) PRIMARY KEY,
    list_id CHAR(36) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    position INT NOT NULL,
    due_date DATE,
    is_archived BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_cards_list
        FOREIGN KEY (list_id)
        REFERENCES lists(id)
        ON DELETE CASCADE
);
CREATE TABLE members (
    id CHAR(36) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    avatar_url VARCHAR(255)
);
CREATE TABLE card_members (
    card_id CHAR(36),
    member_id CHAR(36),

    PRIMARY KEY (card_id, member_id),

    CONSTRAINT fk_card_members_card
        FOREIGN KEY (card_id)
        REFERENCES cards(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_card_members_member
        FOREIGN KEY (member_id)
        REFERENCES members(id)
        ON DELETE CASCADE
);
CREATE TABLE labels (
    id CHAR(36) PRIMARY KEY,
    name VARCHAR(50),
    color VARCHAR(20) NOT NULL
);
CREATE TABLE card_labels (
    card_id CHAR(36),
    label_id CHAR(36),

    PRIMARY KEY (card_id, label_id),

    CONSTRAINT fk_card_labels_card
        FOREIGN KEY (card_id)
        REFERENCES cards(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_card_labels_label
        FOREIGN KEY (label_id)
        REFERENCES labels(id)
        ON DELETE CASCADE
);
CREATE TABLE checklists (
    id CHAR(36) PRIMARY KEY,
    card_id CHAR(36) NOT NULL,
    title VARCHAR(255) NOT NULL,

    CONSTRAINT fk_checklists_card
        FOREIGN KEY (card_id)
        REFERENCES cards(id)
        ON DELETE CASCADE
);
CREATE TABLE checklist_items (
    id CHAR(36) PRIMARY KEY,
    checklist_id CHAR(36) NOT NULL,
    content VARCHAR(255) NOT NULL,
    is_completed BOOLEAN DEFAULT FALSE,

    CONSTRAINT fk_checklist_items_checklist
        FOREIGN KEY (checklist_id)
        REFERENCES checklists(id)
        ON DELETE CASCADE
);
CREATE TABLE comments (
    id CHAR(36) PRIMARY KEY,
    card_id CHAR(36) NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_comments_card
        FOREIGN KEY (card_id)
        REFERENCES cards(id)
        ON DELETE CASCADE
);
CREATE TABLE attachments (
    id CHAR(36) PRIMARY KEY,
    card_id CHAR(36) NOT NULL,
    file_url VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_attachments_card
        FOREIGN KEY (card_id)
        REFERENCES cards(id)
        ON DELETE CASCADE
);
